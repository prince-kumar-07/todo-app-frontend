import "./card.css";
import { MdDelete } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function Card({ cardData, style, showEditWindow }) {
  const { formateDate } = useContext(AppContext);
  const createdAtdate = formateDate(cardData.createdAt);
  const updatedAtdate = formateDate(cardData.updatedAt);

  function handleEditClick(actionType) {
    showEditWindow(actionType, cardData, true);
  }

  return (
    <div className="card" style={style}>
      {
        <div>
          <p className="title">{cardData.title}</p>

          <p className="description">{cardData.description}</p>

          <p className={`status ${cardData.status}`}>
            status: {cardData.status}
          </p>

          {/* <div className={`card ${cardData.status}`} style={style}></div> */}


          <div className="edit-del-timestamp">
            <div className="edit-delete-div">
              <button
                className="del"
                onClick={() => {
                  handleEditClick("delete");
                }}
              >
                <MdDelete />
              </button>
              <button
                onClick={() => {
                  handleEditClick("edit");
                }}
                className="edit"
              >
                <CiEdit />
              </button>
            </div>

            <div className="time-date">
              <p className="createdAt">{`created on: ${createdAtdate}`}</p>
              <p className="updateedAt">{`updated at: ${updatedAtdate}`}</p>
            </div>
          </div>
        </div>
      }
    </div>
  );
}

export default Card;
