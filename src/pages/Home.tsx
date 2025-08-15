import HomeInfo from "../components/Home/HomeInfo";
import FaIcon from "../components/Icons/FaIcon";

const framing_style = "flex flex-col justify-center align-center py-6"
const outer_style = "block border border-black rounded mb-12 mx-12 justify-self-center"
const grid_element_style = "grid lg:grid-cols-2 sm:grid-cols-1"
const inner_style = "flex items-center justify-center font-extrabold text-4xl pt-10"

const titles = ["Jobs", "Users", "Search", "Find"]
const bodies = ["Create and customize job listings quickly.", "Create a Profile, highlighting your background and interests.", "", ""]

function Home() {
    return (
        <>
            <div className={framing_style}>
                <FaIcon iconName="FaHome" color="black"/>
                <div className={outer_style}>
                    <div className={inner_style} >
                    </div>
                    <div className={grid_element_style}>
                        <HomeInfo title={titles[0]} body={bodies[0]}/>
                        <HomeInfo title={titles[1]} body={bodies[1]} />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home;