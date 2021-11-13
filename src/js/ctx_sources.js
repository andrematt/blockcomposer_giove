// URL for testing in localhost
//const db_access_url = "http://127.0.0.1/blockComposer_dbaccess/db_access.php";  //XAMPP
//const db_access_url = "http://127.0.0.1:8000/db_access.php";  //direct PHP server
const triggers_url = "data/triggers/EN_12_11.json";
const actions_url = "data/actions/en_actions_12_11.json";

// Online
//const triggers_url = "https://giove.isti.cnr.it/demo/pat/pat-node-server/EN_12_11.json";
//const actions_url = "https://giove.isti.cnr.it/demo/pat/pat-node-server/en_actions_12_11.json";
const db_access_url ="https://giove.isti.cnr.it/demo/pat/pat-sqlite-server/db_access.php";

// Node test server
//const triggers_url = "http://127.0.0.1:20000/triggers";
//const actions_url = "http://127.0.0.1:20000/actions";

// Node red backend
const nodeUrl = "http://localhost:1880/";

const GLOBALS  = {
  triggers : triggers_url,
  actions : actions_url,
  db_access_url: db_access_url,
  appname: "pat",
  nodeUrl: nodeUrl
};

export default GLOBALS;
