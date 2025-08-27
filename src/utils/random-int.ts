export const randomInt = ({
  max = 100,
  min = 1,
}: {
  max?: number;
  min?: number;
}) => {
  return Math.floor(Math.random() * (max - min + 1) + min);
};
