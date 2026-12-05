import * as React from "react";
import {createRoot} from "react-dom/client";
import OperationsConsole from "./OperationsConsole";
const mount=document.getElementById("workspace");
if(!mount)throw Error("Workspace root missing");
createRoot(mount).render(<OperationsConsole theme="light" specimen="queue"/>);
