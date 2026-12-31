import styled from "styled-components";

export const Box = styled.div`
  background-color: white;
  border-radius: 16px;
  padding: 12px 20px;
  margin-top: 8px;
`;

export const Title = styled.h4`
  margin: 0 0 8px;
  font-size: 12px;
  color: #111;
`;

export const List = styled.ul`
  display: flex;
  gap: 5px;
`;
export const Item = styled.li`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 5px 8px;
  border-radius: 20px;
  background-color: ${props => props.$active ? "#ff6b6b" : "#fff5d6"};
`;

export const Text = styled.span`
  font-size: 9px;
  color: ${props => props.$active ? "white" : "#555"};
`;
