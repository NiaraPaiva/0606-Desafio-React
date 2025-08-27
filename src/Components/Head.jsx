import React from "react";

const Head = (props) => {
  React.useEffect(() => {
    document.title = props.title;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", props.description);
    }
  }, [props.title, props.description]);

  return <></>;
};

export default Head;
