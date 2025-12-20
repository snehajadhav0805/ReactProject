import data from "../../../public/data/content.json";
import Content from "../../components/health-insurance/main-section/content/Content";

function HealthInsurancePage() {
  return (
    <>
      <div className="m-5">
        <h1 className="text-center">Millions of Indians love us because</h1>
        <div className="d-flex gap-3">
            {data.advantage.map((item,index)=>{
                return(<div className="border rounded-3" key={index}>
            <Content item={item} />
          </div>)
            })}
        </div>
      </div>
      {data.features.map((item) => {
        return <Content item={item} />;
      })}
      <div style={{ paddingTop: "50px" }}>
        <Content item={data.basicCover} />;
      </div>
    </>
  );
}
export default HealthInsurancePage;
