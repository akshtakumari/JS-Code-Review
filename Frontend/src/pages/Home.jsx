import React, { useEffect, useState } from 'react';
import Prism from 'prismjs';
import "prismjs/themes/prism-tomorrow.css";
import Editor from 'react-simple-code-editor';
import axios from 'axios';
import Markdown from 'react-markdown';
import rehypeHighlight from "rehype-highlight";
import 'highlight.js/styles/github-dark.css';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [review, setReview] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [ code, setCode ] = useState( 
    `function sum() {
  return 1 + 1
}`);
  
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(()=>{
    if(!token){
      navigate('/');
    }
    findData();
  }, [token]);

  async function findData() {
    try {
      const response = await axios.post(import.meta.env.VITE_BACKEND_URL + '/ai/find-data', {}, {headers: {token}});
      if(response.data.success) {
        setReview(response.data.data.review);
        setCode(response.data.data.code);
      }
    } catch (error) {
      toast.error(error.message);
    }
  }

  async function reviewCode() {
    setIsLoading(true);
    setReview('');
    try {
      const result = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/ai/get-review`,
        { code },
        {headers: {token}}
      );
      if(result.data.response){
        await findData();
        setIsLoading(false);
        setReview(result.data.response);
      }
      else {
        setIsLoading(false);
        toast.error("Failed to get review. Please try again.");
        setReview("❌ Failed to get review. Please try again.");
      }
    }
    catch (error) {
      setIsLoading(false);
      toast.error(error.message);
      setReview("❌ Failed to get review. Please try again.");
    }
  }

  useEffect(() => {
    Prism.highlightAll();
  }, []);

  return (
    <>
      <main className='relative'>
        <Link to='/account' className='text-4xl absolute right-10 top-10 text-zinc-300 cursor-pointer'>
          <i className="ri-account-circle-fill"></i>
        </Link>
        <div className="left">
          <div className="code">
            <Editor
              value={code}
              onValueChange={code => setCode(code)}
              highlight={code => Prism.highlight(code, Prism.languages.javascript, "javascript")}
              padding={10}
              style={{
                fontFamily: '"Fira code", "Fira Mono", monospace',
                fontSize: 16,
                border: "1px solid #ddd",
                borderRadius: "0.7rem",
                height: "100%",
                width: "100%",
                color: "#f8f8f2",
              }}
            />
          </div>
          <button
            className='review'
            onClick={reviewCode}
            >
            Get review
          </button>
        </div>
        <div className="right">
          {review ? (
            <Markdown rehypePlugins={[rehypeHighlight]}>
              {review}
            </Markdown>
          ) : isLoading ? (
            <span style={{ fontSize: "1.2rem" }}><em>Loading review....</em></span>
          ) : (
            <span style={{ fontSize: "1.2rem" }}><em>Click get review to get feedback....</em></span>
          )}
        </div>
      </main>
    </>
  )
}

export default Home