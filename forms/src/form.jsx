import { useState } from "react"

export default function Form() {
    let [formData, setFormData] = useState({                    // 1️⃣ React controls the input value
        userName: "",
        fullName: "",
        password: "",
    })     

    let handleInputChange = (event) => {
        // let fieldName = event.target.name;                      // accessing the field name 
        // let newValue = event.target.value;                      // accesssing the values we try to input in field
        // so now inside state variable we will find the field i.e.fieldName & assign it will newValue

        setFormData((currentData) => {
            return {...currentData, [event.target.name]: event.target.value};     // fieldName will be computed and assigned with new value.
        })
    }

    let handleSubmit = (event) => {
        event.preventDefault();
        console.log(formData);
        setFormData({                           // we passed and saved the data here in new object!
            userName: "",
            fullName: "",
            password: "",
        })
    }
//  NOTE :- htmlFor value inside lable  -   id value inside input            i.e. htmlFor = id
    return (
            <form onSubmit={handleSubmit}>
                <label htmlFor="username">UserName: </label>
                <input type="text" placeholder="enter your full name" value={formData.userName} onChange={handleInputChange} id="username" name="userName"/>
            <br />
                <label htmlFor="fullname">FullName: </label>
                <input type="text" placeholder="enter your full name" value={formData.fullName} onChange={handleInputChange} id="fullname" name="fullName"/>
            <br />
                <label htmlFor="password">Password: </label>
                <input type="password" placeholder="enter your password" value={formData.password} onChange={handleInputChange} id="password" name="password"/>

                <button>Submit Form</button>
            </form>
    )
}