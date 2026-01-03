const Footer = () => {
  return (
    <footer
      style={{
        marginTop: "40px",
        padding: "15px",
        textAlign: "center",
        borderTop: "1px solid #ccc",
      }}
    >
      <p>
        © {new Date().getFullYear()} | Built by <strong>Shajar Afroz Jamal</strong>
      </p>
      <p>Frontend Internship Project</p>
    </footer>
  );
};

export default Footer;
