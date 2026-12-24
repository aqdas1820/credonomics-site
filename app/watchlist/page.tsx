import type { Metadata } from 'next'; import { pageMetadata } from '../seo/site'; import SiteFrame from '../components/SiteFrame'; import WatchlistClient from './WatchlistClient'
export const metadata:Metadata=pageMetadata({title:'Watchlist',description:'Track Indian equities with verified market quotes and personal alerts.',path:'/watchlist'})
export default function Page(){return <SiteFrame><WatchlistClient/></SiteFrame>}
