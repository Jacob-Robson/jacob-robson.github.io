import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import gonefishing from "/gonefishing.png";

export default function NotFound() {
  return (
    <div className="content">
      <Helmet>
        <title>Not Found | MadDogTU</title>
      </Helmet>
      
      <br></br><br></br><br></br>
      <div className="content-container">
    
        <div className="info-section reverse">

          <div className="section-text center">
            <h2>404 Page Not Found</h2>

            <br></br><br></br>

            <Link to="/" className="btn main-blue">
                Home Page
            </Link>
          </div>

          {/* Image */}
          <img
            src={gonefishing}
            alt="Gone Fishing Sign"
            className="section-image"
          />
        </div>


      </div>

    </div>
  );
}
