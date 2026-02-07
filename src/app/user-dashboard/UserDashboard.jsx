import Image from "next/image";
import styles from "./UserDashboard.module.scss";
import UserAvatar from "@/components/common/UserAvatar/UserAvatar";
import ProjectCard from "./ProjectCard/ProjectCard";
import { GiIceCube } from "react-icons/gi";
import { MdAddTask } from "react-icons/md";

import useUserData from "@/components/common/Helper/useUserData";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserCounts } from "../store/userDashboardSlice";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function UserDashboard() {
  const router = useRouter();
  const userData = useUserData();

  const dispatch = useDispatch();
  // const detailCountLoading = useSelector(
  //   (state) => state?.userDashboard?.loading
  // );
  // const allCounts = useSelector(
  //   (state) => state?.userDashboard?.userDetails?.result
  // );
  const projectCount =  useSelector(
    (state) => state?.userDashboard?.userDetails?.result?.project_count
  );

  const isActive = userData?.status == 0 ? true : false;

 useEffect(() => {
  if (userData?.id) {
    dispatch(fetchUserCounts({ user_id: userData.id }));
  }
}, [userData?.id, dispatch]);

  return (
    <>
     

      <div className={styles.dashboardWrapper}>
        <div className={styles.headerCard}>
          <div className={styles.userSection}>
            <UserAvatar
              name={userData?.name}
              size={64}
              isActive={isActive}
              // image='https://images.unsplash.com/photo-1633332755192-727a05c4013d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D'
            />
            <div>
              <h2>Hello, {userData?.name}</h2>
            <p>
          You have {projectCount?.tasks?.pending} <span className={styles.pending}></span> Pending Projects and {projectCount?.tasks?.under_review || 0} under review projects
        </p>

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
                <h2 className={styles.count}>{projectCount}</h2>
              </div>
            </div>
            <div className={styles.card_}>
              <div className={styles.iconWrapper}>
                <MdAddTask size={28} />
              </div>
              <div>
                <p className={styles.label}>Total No of Task's</p>
                <h2 className={styles.count}>{projectCount?.tasks?.total}</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ProjectCard user_id={userData?.id}/>
    </>
  );
}
