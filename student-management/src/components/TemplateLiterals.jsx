import students from "./students_data"
function Add(){
  
    
    return(
       students.map(({Id,Name,Dob,Branch,Python,Tamil,English,Maths,Physics,Chemistry}) => (
        <div key={Id}>
            <h2>{`Id: ${Id}`}</h2>
            <h2>{`Name: ${Name}`}</h2>
            <h2>{`Dob: ${Dob}`}</h2>
            <h2>{`Branch: ${Branch}`}</h2>
            <h2>{`Python: ${Python}`}</h2>
            <h2>{`Tamil: ${Tamil}`}</h2>
            <h2>{`English: ${English}`}</h2>
            <h2>{`Maths: ${Maths}`}</h2>
            <h2>{`Physics: ${Physics}`}</h2>
            <h2>{`Chemistry: ${Chemistry}`}</h2>
        </div>
        ))
    )
}


export default Add