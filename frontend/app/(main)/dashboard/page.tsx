import { API } from '@/lib/getAPI';
import { DashboardDto, ErrorCode } from '@/lib/types';
import { isRedirectError } from 'next/dist/client/components/redirect-error';
import { redirect } from 'next/navigation';
import Dashboard from './GetWeeksData';
import ErrorPage from '@/components/error-page';
import MyProfile from '../profile/page';
import StaticCard from '@/components/staticCard';

export default async function getWeeks(){
    let res;
    try {
      res = await API<DashboardDto>("dashboard", "GET");
    }
    catch (error) {
      if (isRedirectError(error)) throw error;
      return <ErrorPage/>
    }
    if (!res.ok) {
      if (res.error.code === ErrorCode.NOT_FOUND) redirect("/logout");
      else return <ErrorPage/>;
    }
    const { week } = res.data;
    const { studying } = res.data;
    const { totalHours } = res.data;
    const { files } = res.data;
    const { friends } = res.data;
    return (
    <>
      <Dashboard dashboard={res.data} />
    </>
    );
}