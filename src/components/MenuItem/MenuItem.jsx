import { LuAlarmClock } from "react-icons/lu";
import { FaChartPie, FaChartBar } from "react-icons/fa";
import Difficulty from "../Difficulty/Difficulty";
import { Card, Image, Title, Info, InfoItem } from "./MenuItem.styled";

export default function MenuItem({item}) {
    return (
      <Card $hard={item.difficulty === 3}>
        <Image src={item.image} alt={item.title} />
        <Title>{item.title}</Title>

        <Info>
          <InfoItem>
            <LuAlarmClock />
            <span>{item.time} min</span>
          </InfoItem>

          <InfoItem>
            <FaChartPie />
            <span>{item.servings} servings</span>
          </InfoItem>

          <InfoItem>
            <FaChartBar />
            <span>{item.calories} calories</span>
          </InfoItem>
        </Info>
        <Difficulty item={item} />
      </Card>
    );
}