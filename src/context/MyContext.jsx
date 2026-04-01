import { useState } from "react";
import { createContext } from "react";
// import { useContext } from "react";

export let TheamStore= createContext()

export let ContextProvider = ({children}) =>{
    let [sideBar,setSideBar] =useState(false)
    return (
        <TheamStore.Provider value={{sideBar,setSideBar}}>{children}</TheamStore.Provider>
    )
}