import { useState } from "react"
import { useFormik } from 'formik';

const validate = values => {
    const errors = {};
    if (!values.username) {
      errors.username = 'Required';
    }
    // } else if (values.username.length > 15) {
    //   errors.username = 'Must be 15 characters or less';
    // }
  
    return errors;
  };

export default function CommentForm({addNewComment}) {

    // let[formData, setFormData] = useState({
    //     username: "",
    //     remark: "",
    //     rating: 5,
    // })

    const formik = useFormik({
        initialValues: {
          username: '',
          remark: '',
          rating: 5,
        },
        validate,
          onSubmit: values => {
          addNewComment(values);   
        formik.resetForm();     
        },
      });

    // let handleInputChange = (event) => {
    //     setFormData((currentData) => {
    //         return {...currentData, [event.target.name]: event.target.value };
    //     })
    // }

    // let handleSubmitForm = (event) => {
    //     console.log(formData);
    //     addNewComment(formData);            // and finally passing formdata into addNewComment function.
    //     event.preventDefault();
    //     setFormData({                       // to reset with form data that we filled 
    //         username: "",
    //     remark: "",
    //     rating: 5,
    //     })
    // }
// NOTE :- htmlFor value inside lable  -   id value inside input            i.e. htmlFor = id
    return(
        <div>
            <h4>Give a comment</h4>
            <form onSubmit={formik.handleSubmit}>
                <label htmlFor="username">Username: </label>
                <input type="text" placeholder="username" id="username" value={formik.values.username} onChange={formik.handleChange} name="username"/>
                {formik.errors.username ? <p style={{color: "red"}}>{formik.errors.username}</p> : null}
                <br /><br />

                <label htmlFor="remark">Remark: </label>
                <textarea id="remark"  placeholder="Enter your remarks" value={formik.values.remark} onChange={formik.handleChange} name="remark">Remarks</textarea>
                {formik.errors.remark ? <div>{formik.errors.remark}</div> : null}
                <br /><br />

                <label htmlFor="rating">Rating: </label>
                <input type="number" placeholder="rating" id="rating" min={1} max={5} value={formik.values.rating} onChange={formik.handleChange} name="rating"/>
                <br /><br />

                <button type="submit">Add Comment</button>
            </form>
        </div>
    )
}