// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import "./GroupDetails.css";

// const GroupDetails = () => {
//   const { id } = useParams();
//   const [group, setGroup] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchGroup = async () => {
//       try {
//         const res = await axios.get(`http://localhost:5000/api/groups/${id}`);
//         setGroup(res.data);
//       } catch (err) {
//         console.error("Error fetching group:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchGroup();
//   }, [id]);

//   if (loading) return <div>Loading group details...</div>;
//   if (!group) return <div>Group not found</div>;

//   return (
//     <div className="max-w-4xl mx-auto mt-6 p-4 bg-white shadow rounded">
//       {/* Group Cover Photo */}
//       <div className="h-48 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
//         <h2 className="text-2xl font-bold">{group.name}</h2>
//       </div>

//       {/* Group Info */}
//       <div className="mb-4">
//         <p className="text-gray-600">Privacy: {group.privacy}</p>
//         <p className="text-gray-600">Members: {group.members?.length}</p>
//         <p className="text-gray-600">
//           {group.createdBy
//             ? `${group.createdBy.firstName} ${group.createdBy.lastName}`
//             : "Unknown"}
//         </p>
//       </div>

//       {/* Members List */}
//       <div className="mb-6">
//         <h3 className="font-semibold mb-2">Members:</h3>
//         <ul className="list-disc ml-6">
//           {group.members?.map((member) => (
//             <li key={member._id}>
//               {member.firstName}
//               {member.lastName}
//             </li>
//           ))}
//         </ul>
//       </div>

//       {/* Placeholder for Group Posts */}
//       <div>
//         <h3 className="font-semibold mb-2">Group Posts</h3>
//         <p className="text-gray-500">No posts yet. Start the conversation!</p>
//       </div>
//     </div>
//   );
// };

// export default GroupDetails;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./GroupDetails.css"; // External CSS file

const GroupDetails = () => {
  const { id } = useParams();
  const [group, setGroup] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGroup = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/groups/${id}`);
        setGroup(res.data);
      } catch (err) {
        console.error("Error fetching group:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchGroup();
  }, [id]);

  if (loading) return <div className="loading">Loading group details...</div>;
  if (!group) return <div className="not-found">Group not found</div>;

  return (
    <div className="group-details-container">
      {/* Group Cover Photo */}
      <div className="group-cover">
        <h2>{group.name}</h2>
      </div>

      {/* Group Info */}
      <div className="group-info">
        <p>Privacy: {group.privacy}</p>
        <p>Members: {group.members?.length}</p>
        <p>
          {group.createdBy
            ? `${group.createdBy.firstName} ${group.createdBy.lastName}`
            : "Unknown"}
        </p>
      </div>

      {/* Members List */}
      <div className="group-members">
        <h3>Members:</h3>
        <ul>
          {group.members?.map((member) => (
            <li key={member._id}>
              {member.firstName} {member.lastName}
            </li>
          ))}
        </ul>
      </div>

      {/* Placeholder for Group Posts */}
      <div className="group-posts">
        <h3>Group Posts</h3>
        <p>No posts yet. Start the conversation!</p>
      </div>
    </div>
  );
};

export default GroupDetails;

