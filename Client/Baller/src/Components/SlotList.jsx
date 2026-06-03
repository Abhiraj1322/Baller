import { useState } from "react";
import SlotCard from "./SlotCard";

function SlotList() {

  const[slots,setslots] = useState([
    {
      id: 1,
      time: "6:00 PM",
      players: 15
      
    },

    {
      id: 2,
      time: "7:00 PM",
      players: 5
    },

    {
      id: 3,
      time: "8:00 PM",
      players: 14
    }
  ]);

  return (
    <div>

      {slots.map((slot) => (
        <SlotCard
          key={slot.id}
          slot={slot}
          slots={slots}
          setslots={setslots}
        />
      ))}

    </div>
  );
}

export default SlotList;