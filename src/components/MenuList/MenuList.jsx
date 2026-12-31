import MenuItem from "../MenuItem/MenuItem";
import { List } from "./MenuList.styled";

export default function MenuList({data}) {
    return (
        <List>
            {data.map((item) => {
                return (
                    <MenuItem key={item.id} item={item} />
                )
            })}
        </List>
    )
}