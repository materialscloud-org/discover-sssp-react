import { useContext, useEffect } from "react";
import { Col, Row } from "react-bootstrap";
import { useLocation } from "react-router-dom";

import { ssspVersion } from "@sssp";
import { capitalize } from "@sssp/common/utils";
import { FamilyContext, HoverProvider } from "@sssp/context";

import PeriodicTable from "./periodic";
import PseudosLegend from "./PseudosLegend";

import styles from "./TablePage.module.scss";

const TablePage: React.FC = () => {
  const location = useLocation();
  const { activeLibrary, setActiveLibrary } = useContext(FamilyContext);

  useEffect(() => {
    const segments = location.pathname.split("/").filter(Boolean);
    const currentLibrary = segments[segments.length - 1] || "";
    if (currentLibrary) setActiveLibrary(currentLibrary);
  }, [location.pathname, setActiveLibrary]);

  return (
    <div id={styles.tablePage}>
      <header className="page-title">
        <h1 className="display-6">
          SSSP {capitalize(activeLibrary)} v{ssspVersion}
        </h1>
      </header>
      <HoverProvider>
        <Row className="g-3">
          <Col xxl={2} className="m-0">
            <PseudosLegend />
          </Col>
          <Col className="m-0">
            <div id={styles.tableContainer}>
              <PeriodicTable />
            </div>
          </Col>
        </Row>
      </HoverProvider>
      <p className="small text-muted text-start mb-0">
        <em>
          SSSP pseudopotentials were tested only with the PBE functional;
          reliability with other functionals is not guaranteed
        </em>
      </p>
    </div>
  );
};

export default TablePage;
