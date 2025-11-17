import React from "react";
import Usestate from "./compents2/UseState";
import "./App.css";
// import UseEffect from "./compents2/useEffect";
import UseRef from "./compents2/UseRef";
import UseReducer from "./compents2/UseReducer";
import { CreateContextApi } from "./compents2/contextApi/CreateContextApi";
import UseCallback from "./compents2/UseCallback";
import UseMemo from "./compents2/UseMemo";
import FirstClassBasedComponent from "./MYclassBasedComponents/FirstClassBasedComponent";
import ListingStateUp from "./liftingStateUp/ListingStateUp";
import FromHandling from "./fromHandling/FromHandling";
import ParentComponent from "./ReactMemo/ParentComponent";
import ContextApiComponent from "./compents2/contextApi/ContextApiComponent";
import Arrayhandling from "./Arrayhandling";
import ReactRouterRoutes from "./ReactRouterDom/ReactRouterRoutes";
import { BrowserRouter } from "react-router-dom";
import Icrement from "./HigherOrderComponent/Icrement";
import Decrement from "./HigherOrderComponent/decrement";
import Apidata from "./redux-toolkit_with_AsynkThunk/Apidata/Apidata";
import Add_Remove_delete_todo from "./redux-toolkit_with_AsynkThunk/reduxToolkitAllFunctionality/Add_Remove_delete_todo";
import CounterComponentA from "./customHooks/counterComponentA";
import Loginform from "./customeHookForHandlingFormData/Loginform";
import SignUPform from "./customeHookForHandlingFormData/SignUPform";
import ApicallComponent from "./customHookForFetchingData/ApicallComponent";
import AuthComponent from "./Auth0Athentication/AuthComponent";
function App() {
  return (
    <>
      <div className="app-main-div">
        <div className="container">
          {/* <Usestate /> */}
          {/* <UseEffect /> */}
          {/* <UseRef /> */}
          {/* <UseReducer /> */}
          {/* <CreateContextApi /> */}
          {/* <UseMemo /> */}
          {/* <UseCallback /> */}
        </div>
        <div>
          {/* <FirstClassBasedComponent
            name={"mazid mansury"}
            email={"mazidmansury50000@gamil.com"}
          /> */}
          {/* <ParentComponent /> */}
        </div>
        <div>
          <ListingStateUp></ListingStateUp>
        </div>
        <div>{/* <FromHandling /> */}</div>
        {/* this below component for using react.memo */}
        {/* <div>
          <ParentComponent />
        </div> */}
        <div>{/* <ContextApiComponent /> */}</div>
        <div>{/* <Arrayhandling /> */}</div>
        {/* <div>
          <BrowserRouter>
            <ReactRouterRoutes />
          </BrowserRouter>
        </div>*/}
        {/* <div>
          <Icrement />
          <Decrement />
        </div> */}
        {/* <div>
          <Add_Remove_delete_todo />
          <Apidata />
        </div> */}

        {/* 
        coustem hook functionality
         */}
        {/* <div>
          <CounterComponentA />
        </div> */}
        <div>
          {/* <Loginform /> */}
          {/* <SignUPform /> */}
          {/* <ApicallComponent /> */}
        </div>
        <div>
          {/* Auth0 for authentication and authorization */}
          {/* <AuthComponent /> */}
        </div>
      </div>
    </>
  );
}

export default App;
