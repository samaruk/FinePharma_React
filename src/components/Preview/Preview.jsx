import PreviewBox from "./PreviewBox";

const Preview = ({
  files,
  filePath,
  keyPath,
  onRemove,
  urlBuilder,
  readOnly,
  url,
  emptySlot = true,
  fileInput,
  softRemove
}) => {
  const fileInputClickHandler = () => {
    if(!fileInput) return;
    fileInput.current.click();
  }

  return (
    <div className="flex g-8 wrap preview">
      {files.map((file, i) => (
        <PreviewBox
          key={keyPath ? file[keyPath] : i}
          file={file}
          onRemove={onRemove}
          filePath={filePath}
          i={i}
          urlBuilder={urlBuilder}
          readOnly={readOnly}
          url={url}
          softRemove={softRemove}
        />
      ))}
      {emptySlot && (
        <div className="h-100-min w-100-min bg-gray center pointer" onClick={fileInputClickHandler}>
          <div>
            <span className="t-48 t-bold t-center t-white">+</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Preview;
