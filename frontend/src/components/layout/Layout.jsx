import Navbar from './Navbar';

const Layout = ({ children }) => (
  <div className="ds-app-shell">
    <Navbar />
    <main className="ds-main">{children}</main>
    <footer className="ds-footer text-center py-3">
      <small className="text-muted">
        &copy; {new Date().getFullYear()} Dern-Support &mdash; Computer Repair &amp; Technical Support
      </small>
    </footer>
  </div>
);

export default Layout;
