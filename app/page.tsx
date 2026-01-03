import ExploreBtn from "@/components/ExploreBtn"; // default
import EventCard from "@/components/EventCard"; // default
import { events } from '@/lib/constants'; // named export in constants.ts so { }


const Page = () => {
    return (
       <section>
           <h1 className="text-center">The Hub for every Dev <br/> Event you can't miss</h1>
           <p className="text-center mt-5">Hackathons, Meetups, and Conference, All in one place</p>

           <ExploreBtn/>

           <div className="mt-20 space-y-7">
               <h3>Featured Events</h3>

               <ul className="events">
                   {/*{[1,2,3,4,5].map((event) =>(*/}
                   {events.map((event) =>(
                       <li key={event.title}>
                           <EventCard {...event}/>
                       </li>


                       ))}

               </ul>

           </div>
       </section>
    )
}
export default Page
