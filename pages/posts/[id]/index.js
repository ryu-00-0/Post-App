import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';
import prisma from '../../../lib/prisma';
import Layout from '../../../components/Layout';

export default function PostPage(props) {
  const [loadingId, setLoadingId] = useState(null);
  const router = useRouter();

  if (!props || !props.id) {
    return (
      <Layout>
        <div>
          <p>Post not found.</p>
        </div>
      </Layout>
    );
  }

  const deleteComment = async (comment_id) => {
    try {
      setLoadingId(comment_id);
      await fetch('/api/post/delete_comment?id=' + comment_id, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" }
      });

      setLoadingId(null);
      await router.replace(router.asPath);
    } catch (error) {
      console.log("error", error);
      setLoadingId(null);
    }
  };

  const comments = props.comments || [];

  return (
    <Layout>
      <Head>
        <title>{props.title || "Post"}</title>
      </Head>
      <div>
        <h1>{props.title}</h1>
        <h5>{props.content}</h5>
        <div style={{ marginBottom: "16px" }}>
          <Link href={`/posts/${props.id}/comment`}>
            <button>Add a comment</button>
          </Link>
        </div>
        <h6>Comments</h6>
        {comments.length > 0 ? (
          <ul>
            {comments.map((comment, index) => (
              <li key={comment.id || index} style={{ marginBottom: "8px" }}>
                {comment.content}
                <button
                  style={{ marginLeft: "10px" }}
                  onClick={() => deleteComment(comment.id)}
                >
                  {loadingId === comment.id ? "Loading..." : "Delete"}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p>No comments</p>
        )}
      </div>
    </Layout>
  );
}

export const getServerSideProps = async ({ params }) => {
  const post = await prisma.post.findUnique({
    where: {
      id: String(params?.id),
    },
    include: {
      comments: {
        where: { published: true },
        select: { content: true, id: true },
      },
    },
  });

  if (!post) {
    return {
      notFound: true,
    };
  }

  return {
    props: JSON.parse(JSON.stringify(post)),
  };
};