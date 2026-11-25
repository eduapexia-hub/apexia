import {notFound} from 'next/navigation';
import topics from '@/app/learning-engine/topic-index.json';
import TopicPlayer from '@/app/learning-engine/TopicPlayer';

export function generateStaticParams(){return topics.map(t=>({subject:t.clusterId,chapter:t.topicCode}));}
export const dynamicParams=false;
export default async function TopicRoute({params}:{params:Promise<{subject:string;chapter:string}>}){
 const {subject,chapter}=await params;
 const topic=topics.find(t=>t.clusterId===subject&&t.topicCode===chapter);
 if(!topic)notFound();
 return <TopicPlayer topic={topic}/>;
}
