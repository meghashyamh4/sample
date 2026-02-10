import Search from "./search";
import Upload from "./upload";
import Navigator from "./navigator";

const Dashboard = () => {
  return (
    <div className="w-screen h-screen flex flex-col">
      <Navigator />
      {/* <Search />
      <Upload /> */}
      <div className="p-8">
        <h1>Welcome to  Document Manager</h1>
        {/* <p>This content is only visible to signed-in users.</p> */}
      </div>
    </div>
  );
};
export default Dashboard;
