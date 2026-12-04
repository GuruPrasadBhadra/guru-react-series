import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, PostCard } from "../components/Index";
import appService from "../appwrite/services/appwriteconfig";
import { useSelector } from "react-redux";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();
  const statedata=useSelector(state=>state)
console.log("statedata is", statedata)
  useEffect(() => {
    appService.getPosts().then((post) => {
      console.log("in home post is ", post)
      if (post) {
        setPosts(post.rows);
      }
    });
  }, []);

  if (posts.length === 0) {
    return (
      <div className="w-full py-8 mt-4 text-center">
        <Container>
          <div className="flex flex-wrap">
            <div className="p-2 w-full">
              <h1 className="text-2xl font-bold hover:text-gray-500">
                Login to read posts
              </h1>
            </div>
          </div>
        </Container>
      </div>
    );
  }
  return (
    <div className="w-full py-8">
      <Container>
        <div className="flex flex-wrap">
          {posts.map((post) => (
            <div key={post.$id} className="p-2 w-1/4">
              <PostCard {...post} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Home;
