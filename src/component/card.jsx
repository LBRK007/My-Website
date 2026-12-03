function Card({image,head,para}){
    return(
        <div className="card">
            <img src={image} alt="" />
            <h1>{head}</h1>
            <p>{para}</p>
        </div>
    )
}
export default Card