import { FaHistory, FaMapMarkerAlt } from "react-icons/fa";

function RecentSearches({ searches, onSearchClick }) {
  if (searches.length === 0) return null;

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="card bg-white bg-opacity-10 text-white border-0 shadow-lg">
          <div className="card-body">
            <h5 className="card-title d-flex align-items-center mb-3">
              <FaHistory className="me-2" />
              Recent Searches
            </h5>
            <div className="d-flex flex-wrap gap-2">
              {searches.map((city, index) => (
                <button
                  key={index}
                  className="btn btn-outline-light btn-sm"
                  onClick={() => onSearchClick(city)}
                >
                  <FaMapMarkerAlt className="me-1" size={12} />
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecentSearches;
