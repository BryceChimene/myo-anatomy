interface MyComponentProps {
    id: number;
    title: string;
    desc?: string; // Optional prop
  }

  const ExerciseCard: React.FC<MyComponentProps> = ({ id, title, desc }) => {
    return (
      <div className="w-[200px] h-[100px] border text-white border-primary bg-background">
        <h4>{title}</h4>
        <p>{desc}</p>
      </div>
    );
  };

  export default ExerciseCard;