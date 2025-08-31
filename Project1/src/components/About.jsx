import React from "react";
import chatgptimg5 from "../assets/chatgptimg5.png";
export function About() {
    const styles = {
        marginLeft: '60px',
        marginRight: '50px',
        padding:'10px',
    }
    return (
        <div style={styles}>
            <h1 style={{marginTop: '30px', marginBottom: '15px' }}>Detailed Information about career path page </h1>
            <ol style={{marginLeft: '20px',marginBottom:'30px'}}>
                <li>
                    On the Career Path page, the information is arranged in a structured, layered format that makes it easy for students to explore
                    their future options step by step.
                </li>
                <li>
                    The journey begins with the first layer, which displays the main streams available after Class 10 — Science, Commerce, Arts, Diploma, and Vocational courses.
                </li>
                <li>
                    Once a stream is chosen, the student moves into the second layer, which presents the branches under
                    that stream. For example, if a student selects Science, they will see branches like MPC (Maths, Physics, Chemistry), BiPC (Biology, Physics,
                    Chemistry), or MEC (Maths, Economics, Commerce). Similarly, Commerce may open up to CEC (Civics, Economics, Commerce) or MEC. This layer helps
                    students refine their choices by narrowing the stream into specific subject combinations.
                </li>
                <li>
                    The third layer is the most detailed and informative part of the system. Here, each branch expands into possible career paths. For example, MPC can
                    lead to Engineering, Architecture, or Defence careers, while BiPC can open opportunities in Medicine, Pharmacy, Agriculture, or Life Sciences.
                </li>
                <li>
                    Along with each career path, students can also find information about the entrance exams required to pursue that career (such as JEE for
                    Engineering or NEET for Medicine).
                </li>
                <li>
                    Additionally, every career path includes a “Recommended For” section that explains what kind of students
                    might be most suited for it. For example, Engineering may be recommended for students who enjoy problem-solving and logical thinking, while
                    Medicine may suit those interested in biology and helping others.
                </li>
                <li>
                    This layered structure ensures that students don’t feel overwhelmed. They can start broadly by selecting a stream,
                    then gradually narrow down to branches, and finally explore detailed career paths with their requirements and suitability. This step-by-step
                    approach makes the process of career guidance more organized, clear, and personalized.
                </li>
            </ol>
            <img src={chatgptimg5} style={{height:'70vh', width:'100%', objectFit:'cover',borderRadius:'20px'}}></img>
        </div>
    )
}