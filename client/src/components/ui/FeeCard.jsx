import SalaryCard from './SalaryCard.jsx';

export default function FeeCard(props) {
  const { className = '', icon = 'fee', ...rest } = props;

  return (
    <SalaryCard
      {...rest}
      icon={icon}
      className={`ui-fee-cards ${className}`.trim()}
    />
  );
}
