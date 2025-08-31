import React from "react";
import { Link } from "react-router-dom";
export function Login() {
  const blocks = Array.from({ length: 105 }, (_, i) => (
    <div key={i} className="block"></div>
  ));

  return (
    <>
      <style>{`
        body {
          margin: 0;
          padding: 0;
          font-family: Arial, sans-serif;
        }

        .grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  grid-auto-rows: minmax(100px, auto);
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
}

        .block {
          background-color: #00070c;
          border: 1px solid rgb(1, 7, 8);
          aspect-ratio: 1/1;
          width: 100%;
          transition: background-color 3s ease, border 0.3s ease;
        }

        .block:hover {
          background-color: cyan;
          border: 1px solid black;
          transition: background-color 0s ease, border 0s ease;
          z-index:1;
        }

        .form {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 4;
           
          background-color:black;
          border-radius: 8px;
        }

        form {
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding: 30px;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(66, 210, 233, 0.3);
        }

        h1.sign {
          text-align: center;
          margin-bottom: 10px;
        }

        label {
          font-weight: bold;
          margin-bottom:2px;
        }

        input, button {
          padding: 6px;
          border-radius: 4px;
          border: 1px solid #ccc;
          font-size: 15px;
          color:black;
          margin-bottom:5px;
        }

        .btn {
          background: #0a3d62;
          color: black;
          border: none;
          cursor: pointer;
          margin-top:4px;
          margin-bottom:5px;
          transition: background 0.3s ease;
          width:40%;
          text-align:center;
        }

        .btn:hover {
          background: cyan;
        }

        p {
           margin: 0;
          font-size: 12px;
           font-weight: normal;
          line-height: 1.2;
          display:flex;
          justify-content:end;
          align-items:center;
          margin-bottom:15px;
        }

        p a {
          text-decoration: none;
          color: blue;
          vertical-align: middle;
          align-self:flex-end;
          padding-left:3px;
          transistion: 3s linear;
        }

        a:active{
           transform:scale(1.1);
        }


      `}</style>

      <div className="grid-container">
        {blocks}

        <div className="form">
          <form>
            <h1 className="sign">Sign In</h1>

            <label htmlFor="username">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter Email"
              required
            />

            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter Password"
              required
            />

            <input type="submit" value="Sign In" className="btn" />
            <p>Don't have an account? <Link to={'/registration'}>Register</Link></p>
          </form>
        </div>
      </div>
    </>
  );
}
