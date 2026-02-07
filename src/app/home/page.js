'use client'

import React from 'react'
import HomeDashboard from '../home-dashboard/HomeDashboard'
import UserDashboard from '../user-dashboard/UserDashboard'
import { DashboardLoader, NoDashboard } from '@/components/common/Loader/Loader'
import ClientDashboard from '../client-dashboard/ClientDashboard'
import useUserData from '@/components/common/Helper/useUserData'

const HomeDashboard2 = () => {
 const userData = useUserData()

  let DashboardComponent = <DashboardLoader />

  if (userData) {
    if (userData.is_admin === 1) {
      DashboardComponent = <HomeDashboard />
      } else if (userData.is_client === 1) {
      DashboardComponent = <ClientDashboard />
    } else if (userData.is_employee === 1) {
      DashboardComponent = <UserDashboard />
    } else {
      DashboardComponent = <NoDashboard />
    }
  }

  return <>{DashboardComponent}</>
}

export default HomeDashboard2




