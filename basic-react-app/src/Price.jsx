export default function Price({oldPrice, newPrice}) {
    let oldStyles = {
        textDecorationLine : "line-through"
    }
    let newStyles = {
        fontWeight : "bold"
    }
    let styles = {
        backgroundColor: "#e0c367",
        height: "50px",    
        width: "300px",
        borderBottomLeftRadius: "24px",
        borderBottomRightRadius: "24px",
    }

    return (
        <div style={styles}>
            <span style={oldStyles}>{oldPrice}</span>
            &nbsp;
            &nbsp;
            &nbsp;
            <span style={newStyles}>{newPrice}</span>
        </div>
    )
}