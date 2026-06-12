const fileInput = document.getElementById("fileInput");

const roleSelect = document.getElementById("roleSelect");

const uploadScreen =
document.getElementById("uploadScreen");

const loadingScreen =
document.getElementById("loadingScreen");

const resultScreen =
document.getElementById("resultScreen");

const rankingContainer =
document.getElementById("rankingContainer");




// ROLE SKILLS
const roleSkills = {

  sde: [
    "javascript",
    "java",
    "python",
    "react",
    "node",
    "html",
    "css",
    "sql",
    "git"
  ],

  data: [
    "python",
    "sql",
    "excel",
    "tableau",
    "power bi",
    "statistics",
    "numpy",
    "pandas"
  ],

  ml: [
    "python",
    "tensorflow",
    "pytorch",
    "machine learning",
    "deep learning",
    "numpy",
    "pandas",
    "scikit"
  ]

};





// START ANALYSIS
async function startAnalysis(){

  const files = fileInput.files;

  if(files.length === 0){

    alert("Upload resumes first");

    return;
  }



  uploadScreen.classList.add("hidden");

  loadingScreen.classList.remove("hidden");



  rankingContainer.innerHTML = "";



  const selectedRole =
  roleSelect.value;



  let candidates = [];




  // LOOP THROUGH FILES
  for(let file of files){

    try{

      const text =
      await file.text();

      const candidate =
      analyzeResume(
        file.name,
        text.toLowerCase(),
        selectedRole
      );

      candidates.push(candidate);

    }

    catch(error){

      console.log(error);

    }

  }




  // SORT BY SCORE
  candidates.sort(
    (a,b) => b.score - a.score
  );



  displayResults(candidates);



  loadingScreen.classList.add("hidden");

  resultScreen.classList.remove("hidden");

}





// ANALYZE RESUME
function analyzeResume(
  name,
  text,
  role
){

  const requiredSkills =
  roleSkills[role];



  let matchedSkills = [];



  requiredSkills.forEach(skill => {

    if(text.includes(skill)){

      matchedSkills.push(skill);

    }

  });





  // SCORE
  let score =
  matchedSkills.length * 10;





  // EXPERIENCE
  let experience =
  "Fresher";



  if(text.includes("intern")){

    experience =
    "Internship Experience";

    score += 10;

  }



  if(text.includes("experience")){

    experience =
    "Experienced";

    score += 20;

  }





  // EDUCATION BONUS
  if(
    text.includes("b.tech") ||
    text.includes("computer science")
  ){

    score += 10;

  }





  // LIMIT SCORE
  if(score > 100){

    score = 100;

  }





  // HR FEEDBACK
  let feedback = "";



  if(score >= 80){

    feedback =
    "Excellent candidate. Strong fit for role.";

  }

  else if(score >= 60){

    feedback =
    "Good candidate with decent skill match.";

  }

  else if(score >= 40){

    feedback =
    "Average profile. Needs improvement.";

  }

  else{

    feedback =
    "Low match for selected role.";

  }





  // STRENGTHS
  let strengths = [];



  if(matchedSkills.length >= 6){

    strengths.push(
      "Strong technical skill match"
    );

  }



  if(
    experience === "Experienced"
  ){

    strengths.push(
      "Has professional experience"
    );

  }



  if(
    experience ===
    "Internship Experience"
  ){

    strengths.push(
      "Has internship exposure"
    );

  }



  if(
    text.includes("project")
  ){

    strengths.push(
      "Project-based practical knowledge"
    );

  }



  if(
    text.includes("leadership")
  ){

    strengths.push(
      "Leadership qualities detected"
    );

  }



  if(
    matchedSkills.includes("python")
  ){

    strengths.push(
      "Strong programming foundation"
    );

  }



  if(
    matchedSkills.includes("react")
  ){

    strengths.push(
      "Frontend development capability"
    );

  }





  return {

    name,
    score,
    matchedSkills,
    experience,
    feedback,
    strengths

  };

}





// DISPLAY RESULTS
function displayResults(candidates){

  rankingContainer.innerHTML = "";




  candidates.forEach(
    (candidate,index) => {

      const card =
      document.createElement("div");



      card.className =
      "candidate-card";




      // BEST CANDIDATE
      if(index === 0){

        card.style.border =
        "2px solid gold";

      }




      card.innerHTML = `

        <div class="rank">
          #${index + 1}
        </div>



        <div class="candidate-info">

          <h3>
            ${candidate.name}
          </h3>



          <p>
            <strong>ATS Score:</strong>
            ${candidate.score}/100
          </p>



          <p>
            <strong>Experience:</strong>
            ${candidate.experience}
          </p>



          <p>
            <strong>Matched Skills:</strong>
          </p>



          <div class="skills">

            ${
              candidate.matchedSkills
              .map(skill =>
                `<span>${skill}</span>`
              )
              .join("")
            }

          </div>




          <p style="margin-top:15px;">
            <strong>HR Feedback:</strong>
            ${candidate.feedback}
          </p>





          <p style="margin-top:15px;">
            <strong>
              Why Ranked Higher:
            </strong>
          </p>




          <div class="skills">

            ${
              candidate.strengths
              .map(item =>
                `<span>${item}</span>`
              )
              .join("")
            }

          </div>

        </div>

      `;



      rankingContainer.appendChild(card);

    }

  );

}