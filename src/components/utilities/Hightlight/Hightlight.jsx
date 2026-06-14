const Hightlight = ({children, type = 'default', className, ...rest}) => {
  // type: info | primary | default | warning
  return (
    <div className={`brick label ${type} ${className}`}>
      {children}
    </div>
  );
};

export default Hightlight;
