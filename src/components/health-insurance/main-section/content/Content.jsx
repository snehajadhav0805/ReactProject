import data from "../../../../../public/data/content.json"

function Content(){
    return(<div>
        {data.features.map((item)=>{
            return(
                <div>
                    <img src={item.image} alt={item.heading}/>
                    <h2>{item.heading}</h2>
                    <p>
                       {item.info}
                    </p>
                </div>

            )
        })}

    </div>)
    

}


export default Content;