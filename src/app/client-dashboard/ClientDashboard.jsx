// import styles from "./ClientDashboard.module.scss";
// import UserAvatar from "@/components/common/UserAvatar/UserAvatar";
// import ProjectCard from "./ClientCard/ProjectCard";
// import { GiIceCube } from "react-icons/gi";
// import NotificationCard from "./ClientCard/NotificationCard";
// import useUserData from "@/components/common/Helper/useUserData";
// import { useDispatch, useSelector } from "react-redux";
// import { useEffect } from "react";
// import { fetchClientCounts } from "../store/clientDashboartSlice";

// export default function ClientDashboard() {
//   const dispatch = useDispatch();
//   const userData = useUserData();
//   const client_id = userData?.id;
//    const projectcount = useSelector(
//     (state) => state?.clientDashboard?.clientDetails?.result?.project_count || 0
//    )
//   // const allCounts = useSelector(
//   //   (state) => state?.clientDashboard?.clientDetails?.result || {}
    
//   // );
  

//   const isActive = userData?.status == 0 ? true : false;

//   useEffect(() => {
//     if (client_id) {
//       dispatch(fetchClientCounts({ client_id }));
//     }
//   }, [client_id, dispatch]);

//   return (
//     <>
//       <div className={styles.dashboardWrapper}>
//         <div className={styles.headerCard}>
//           <div className={styles.userSection}>
//             <UserAvatar
//               name={userData?.name}
//               size={64}
//               isActive={isActive}
//               // image="https://images.unsplash.com/photo-1633332755192-727a05c4013d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D"
//             />
//             <div>
//               <h2>Hello, {userData?.name}</h2>
//               <p>
//                 Here’s an overview of your account and support status
//               </p>
//             </div>
//           </div>
//           <div className={styles.hrLine}></div>
//           <div className={styles.statsContainer}>
//             <div className={styles.card_}>
//               <div className={styles.iconWrapper}>
//                 <GiIceCube size={28} />
//               </div>
//               <div>
//                 <p className={styles.label}>Total No of Project's</p>
//                 <h2 className={styles.count}>{projectcount}</h2>
//               </div>
//             </div>
          
//           </div>
//         </div>
//       </div>
//       <ProjectCard client_id={client_id} />
//       <NotificationCard />
//     </>
//   );
// }

import styles from "./ClientDashboard.module.scss";
import UserAvatar from "@/components/common/UserAvatar/UserAvatar";
import ProjectCard from "./ClientCard/ProjectCard";
import { GiIceCube } from "react-icons/gi";
import NotificationCard from "./ClientCard/NotificationCard";
import useUserData from "@/components/common/Helper/useUserData";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchClientCounts } from "../store/clientDashboartSlice";

export default function ClientDashboard() {
  const dispatch = useDispatch();
  const userData = useUserData();
  const client_id = userData?.id;
  const { clientDetails = {}, loading = false, error = null } = useSelector((state) => state.clientDashboard || {});
  const projectcount = clientDetails?.result?.project_count || 0;
  const isActive = userData?.status === 0;

  useEffect(() => {
    if (client_id) {
      console.log("client_id:", client_id); // Debug client_id
      dispatch(fetchClientCounts({ client_id }));
    }
  }, [client_id, dispatch]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message || "Failed to fetch data"}</div>;
  }

  return (
    <div className={styles.dashboardWrapper}>
      <div className={styles.headerCard}>
        <div className={styles.userSection}>
          <UserAvatar
            name={userData?.name}
            size={64}
            isActive={isActive}
          />
          <div>
            <h2>Hello, {userData?.name}</h2>
            <p>Here’s an overview of your account and support status</p>
          </div>
        </div>
        <div className={styles.hrLine}></div>
        <div className={styles.statsContainer}>
          <div className={styles.card_}>
            <div className={styles.iconWrapper}>
              <GiIceCube size={28} />
            </div>
            <div>
              <p className={styles.label}>Total No of Project's</p>
              <h2 className={styles.count}>{projectcount}</h2>
            </div>
          </div>
        </div>
      </div>
      <ProjectCard client_id={client_id} />
      <NotificationCard />
    </div>
  );
}