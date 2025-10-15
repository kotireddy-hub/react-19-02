import { Activity, useState } from "react";
import { Siderbar } from "./Siderbar";

const Home = () => {
    const [isShowingSidebar, setIsShowingSidebar] = useState(true);

return (
    <>
    {/* {
        isShowingSidebar && <Siderbar />
    } */}
    <Activity mode={ isShowingSidebar ? 'visible': 'hidden'}>
        <Siderbar />
    </Activity>
    <main>
        <button onClick={ () => setIsShowingSidebar(!isShowingSidebar)}>Toggle sidebar</button>
        <h1>Main Content</h1>
    </main>
    </>
)
};

export default Home;