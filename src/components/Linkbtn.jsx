import { Link } from "react-router";

function Linkbtn({ classes, text, url }) {
  return (
    <Link to={url} className={`${classes}`}>
      {text}
    </Link>
  );
}

export default Linkbtn;
