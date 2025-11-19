import Nav from "./nav";

function Header({ title }) {
  return (
    <>
      <h1 className="text-2xl xl:text-4xl text-center font-semibold">
        {title}
      </h1>
      <p className="text-sm xl:text-xl text-center">Powered by: Ferdiyansyah</p>
      <Nav />
    </>
  );
}

export default Header;
