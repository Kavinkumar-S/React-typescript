import type { Users } from "../types/User.types";

interface Userprops {
  user: Users;
}

const Usercard: React.FC<Userprops> = ({ user }) => {
  return (
    <>
      <div className="card me-3" style={{ width: "18rem" }} key={user.nat}>
        <div className="card-body">
          <h5 className="card-title">
            {user?.name?.first} - {user?.name?.last}
          </h5>
          <h6 className="card-subtitle mb-2 text-muted">Card subtitle</h6>
          <p className="card-text">
            {user?.email ? user.email : "No email provided"}
          </p>
          <a href="#" className="card-link">
            Card link
          </a>
          <a href="#" className="card-link">
            Another link
          </a>
        </div>
      </div>
    </>
  );
};

export default Usercard;
