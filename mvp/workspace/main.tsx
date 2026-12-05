import * as React from "react";
import {createRoot} from "react-dom/client";
import OperationsConsole,{JourneyExplorer,WebsiteAssessment} from "./OperationsConsole";
const mount=document.getElementById("workspace");
if(!mount)throw Error("Workspace root missing");
const surface=new URLSearchParams(location.search).get("surface");
createRoot(mount).render(surface==="journeys"?<JourneyExplorer/>:surface==="assessment"?<WebsiteAssessment/>:<OperationsConsole theme="light" specimen="queue"/>);
