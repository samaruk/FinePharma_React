const Path = ({path}) => {
  return (
    <section className="bg-nav-top">
      <div className="container">
        <h2 className="t-18 t-bold mb-4 t-primary t-uppercase">{path.title}</h2>
        <p className="path t-12 t-black">{path.address}</p>
      </div>
    </section>
  );
};

export default Path;
