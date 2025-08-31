import React from "react";
import chatgptimg4 from "../assets/chatgptimg4.png";

function Home(){
  
  const styles = {
      margin:"30px",
      padding:"13px 20px"
  }

   return(
    <div style={styles}>
      <p>Iam still working on this page</p>
      <h1 style={{marginBottom:"20px"}}>Career Guaidance! 💭  </h1>
      <p style={{marginBottom:"20px"}}>
        This website is designed to help students and parents make informed decisions about career pathways after Class 10.
        Many students feel confused at this stage because it’s the first turning point in their academic journey. 
        Choosing the right stream or course can shape future education and career opportunities. Our platform provides clear,
        structured, and reliable information about all available options after Class 10, along with their scope, duration, and future prospects.
        Our website aims to remove that confusion by providing clear, reliable, and easy-to-understand information about every option available
        after Class 10.
      </p>
      <img src={chatgptimg4} style={{ width: "100%", height: "80vh", objectFit: "cover",marginBottom:"20px" ,borderRadius:"20px"}}></img>
      <h3 style={{marginBottom:"12px"}}>Why This Website is Useful</h3>
      <ol>
        <li style={{marginLeft:"20px"}}> For Students
          <ul style={{marginLeft:"10px",marginBottom:"10px"}}>
            <li>Many students are unsure whether to choose Science, Commerce, Arts, Diploma, or Vocational courses.</li>
            <li>This site explains each option in detail — eligibility, duration, future scope, and career opportunities.</li>
            <li>It helps students pick a stream that matches their interests, strengths, and long-term goals.</li>
          </ul>
        </li>
        <li style={{marginLeft:"20px",marginBottom:"50px"}}> For Parents
          <ul style={{marginLeft:"10px"}}>
            <li>Parents often want to guide their children but don’t always have updated information about modern career paths.</li>
            <li>This website provides authentic, structured guidance that parents can trust while helping their child make the right decision.</li>
          </ul>
        </li>
      </ol>
      <h2 style={{marginBottom:"5px"}}>About Page</h2>
      <p style={{marginBottom:"20px"}}>The About Page explains how to use this website effectively. It provides step-by-step guidance on where to find career options, 
        how to compare different courses, and how parents, teachers, and counselors can use this platform as a reference. It’s the perfect
         starting point for anyone visiting the site for the first time.
      </p>
      <h2 style={{marginBottom:"5px"}}>CareerPath Page</h2>
      <p>The Career Path Page contains detailed information about every possible option after Class 10 — Science, Commerce, Arts, Diploma courses,
         ITI, Vocational training, and more. For each option, you will find details like eligibility, duration, scope, and future opportunities.
          This helps students choose a path that matches their skills, interests, and long-term goals.
      </p>
    </div>

   )
}
export default Home;