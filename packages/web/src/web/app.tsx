import { Route, Switch } from "wouter";
import Index from "./pages/index";
import OrderPage from "./pages/order";
import SuccessPage from "./pages/success";
import AdminPage from "./pages/admin";
import AdminProductsPage from "./pages/admin-products";
import { Provider } from "./components/provider";
import { AgentFeedback } from "@runablehq/website-runtime";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/pedido/:code" component={OrderPage} />
        <Route path="/sucesso" component={SuccessPage} />
        <Route path="/admin" component={AdminPage} />
        <Route path="/admin/produtos" component={AdminProductsPage} />
        <Route component={Index} />
      </Switch>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
    </Provider>
  );
}

export default App;
