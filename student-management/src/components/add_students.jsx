  import students from "./students_data";
  const newStudent=[]
  
  const addStudent=(Id,Name,Dob,Branch,Python,Tamil,English,Maths,Physics,Chemistry)=>{
        newStudent=[ ...students,{Id,Name,Dob,Branch,Python,Tamil,English,Maths,Physics,Chemistry} ];
    };
    addStudent(11,"Devaraj","30-10-2003","CSE",98,80,90,95,85,95);
export default addStudent