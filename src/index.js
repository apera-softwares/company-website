import React, { Component } from "react";
import ReactDOM from "react-dom";
import "./index.scss";
import PageScrollTop from "./component/PageScrollTop";
import AperraWebsite from "./home/AperraWebsite";
import About from "./elements/About";
import Contact from "./elements/Contact";
import error404 from "./elements/error404";
import WebDevlopmentDetails from "./elements/services/web-devlopment";
import MobileAppDevlopmentDetails from "./elements/services/mobile-app-devlopment";
import DigitalMarketingDetails from "./elements/services/digital-marketing";
import ReportOneWeb from "./elements/project-details/ReportOneWeb";
import ReportOneIOS from "./elements/project-details/ReportOneIOS";
import ReportOneAndroid from "./elements/project-details/ReportOneAndroid";
import FolderOneWeb from "./elements/project-details/FolderOneWeb";
import PitchlaneWeb from "./elements/project-details/PitchlaneWeb";
import UzerKhanWeb from "./elements/project-details/UzerKhanWeb";
import EAuctionsHubWeb from "./elements/project-details/EAuctionsHubWeb";
import EAuctionsHubApp from "./elements/project-details/EAuctionsHubApp";
import RojgarManpowerApp from "./elements/project-details/RojgarManpowerApp";
import RojgarManpowerHiringApp from "./elements/project-details/RojgarManpowerHiringApp";
import OasisThemesWeb from "./elements/project-details/OasisThemesWeb";
import YojakWeb from "./elements/project-details/YojakWeb";
import SaarthiApp from "./elements/project-details/SaarthiApp";
import HoneybeeHarryWeb from "./elements/project-details/HoneybeeHarryWeb";
import GkcKlinicaWeb from "./elements/project-details/GkcKlinicaWeb";
import WoogyyApp from "./elements/project-details/WoogyyApp";
import CoitDentalWeb from "./elements/project-details/CoitDentalWeb";

import { BrowserRouter, Switch, Route } from "react-router-dom";
import * as serviceWorker from "./serviceWorker";
import PrivacyPolicy from "./home/PrivacyPolicy";
import TermsCondition from "./home/TermsCondition";

class Root extends Component {
  render() {
    return (
      <BrowserRouter basename={""} element={{}}>
        <PageScrollTop>
          <Switch>
            {/*Apera website routes */}
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/`}
              component={AperraWebsite}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/web-devlopment`}
              component={WebDevlopmentDetails}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/mobile-app-devlopment`}
              component={MobileAppDevlopmentDetails}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/digital-marketing`}
              component={DigitalMarketingDetails}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/details/report-one-web`}
              component={ReportOneWeb}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/details/report-one-ios`}
              component={ReportOneIOS}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/details/report-one-android`}
              component={ReportOneAndroid}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/details/folder-one-web`}
              component={FolderOneWeb}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/details/pitchlane-web`}
              component={PitchlaneWeb}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/details/oasis-themes`}
              component={OasisThemesWeb}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/details/yojak-web`}
              component={YojakWeb}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/details/saarthi-app`}
              component={SaarthiApp}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/details/honeybee-harry`}
              component={HoneybeeHarryWeb}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/details/gkc-klinica`}
              component={GkcKlinicaWeb}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/details/woogyy-app`}
              component={WoogyyApp}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/details/coit-dental`}
              component={CoitDentalWeb}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/details/uzerkhan-web`}
              component={UzerKhanWeb}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/details/euactionshub-web`}
              component={EAuctionsHubWeb}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/details/euactionshub-app`}
              component={EAuctionsHubApp}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/details/rojgar-manpower-app`}
              component={RojgarManpowerApp}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/details/rojgar-manpower-hiring-app`}
              component={RojgarManpowerHiringApp}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/contact`}
              component={Contact}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/about`}
              component={About}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/privacy-policy`}
              component={PrivacyPolicy}
            />
            <Route
              exact
              path={`${process.env.PUBLIC_URL}/terms-condition`}
              component={TermsCondition}
            />
            <Route
              path={`${process.env.PUBLIC_URL}/404`}
              component={error404}
            />


            <Route component={error404} />
          </Switch>
        </PageScrollTop>
      </BrowserRouter>
    );
  }
}

ReactDOM.render(<Root />, document.getElementById("root"));
serviceWorker.register();
