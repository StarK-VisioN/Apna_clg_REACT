import { useState } from "react"
import "./Comment.css"
import CommentForm from "./CommentForm";
export default function Comment() {
    let [comments, setComments] = useState([{               // there are comments which contents info i.e. username, rating, reviews so for each comment will store them in {object}, and as like there will be many comments so will store them in [array] i.e. array of object   [{}]
        username: "@nh",
        remark: "great job!",
        rating: 4
    }]);     
    
    let addNewComment = (comment) => {                 // this comment is the new comment object
        setComments((currentComments) => [...currentComments, comment]);        // where we will spread all comments and adds our new comment
    }

    return(
        <>
        <div>
            <h4>All Comments</h4>
            {comments.map((comment, idx) => {                   // comments are in array...so we used .map function
                return (
                    <div className="comment" key={idx}>
                    <span>{comment.remark}</span>
                    &nbsp;
                    <span>(rating = {comment.rating})</span>
                    <p>- {comment.username}</p>
                 </div>
                )
            })}
            
        </div>
        <hr />
        <CommentForm addNewComment={addNewComment}/>        {/*passing the above function as a prop & receive this prop in CommentForm.jsx page*/}
        </>
        
    )
}