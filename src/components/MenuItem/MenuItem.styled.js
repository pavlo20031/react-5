import styled from "styled-components";

export const Card = styled.li`
  width: 235px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px;
  border-radius: 20px;
  color: #222;
  border: 2px solid ${(props) => (props.$hard ? "#ff6b6b" : "transparent")};
  background-color: ${(props) => (props.$hard ? "#fff0f0" : "transparent")};
  box-shadow: ${(props) => props.$hard ? "0 4px 15px rgba(255, 107, 107, 0.25)" : "none"};
`;

export const Image = styled.img`
  width: 220px;
  height: 220px;
  object-fit: cover;
  border-radius: 16px;
`;

export const Title = styled.h3`
  font-size: 12px;
  font-weight: 700;
  text-align: center;

  margin-top: 10px;
  margin-bottom: 8px;

  color: #111;
`;

export const Info = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;

  width: 100%;
  min-height: 34px;
  padding: 8px 10px;

  background-color: #fff;
  border-radius: 30px;
`;

export const InfoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  font-size: 9px;
  color: #555;
  white-space: nowrap;

  svg {
    width: 16px;
    height: 16px;
    color: #222;
  }
`;
