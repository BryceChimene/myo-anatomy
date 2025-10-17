import ExerciseCard from "@/components/cards/ExerciseCard";
import exercises from "@/data/exercises";
import Background1 from "@/components/background/Background1";

export default function Home() {
  return (
    <>
      <Background1 />

      <div className="bg-background z-0 flex justify-center items-center h-[var(--height-diagram-area)]">
        <h1 className="fixed">Diagram</h1>
      </div>

      <div className="bg-foreground w-screen h-screen absolute top-[var(--height-diagram-area)+65px] z-10 flex items-center">
        {/* This is the foreground that covers the diagram but stays under background */}
      </div>

      <div className="absolute bg-foreground/50 w-screen h-screen top-[var(--height-diagram-area)+65px] z-30">
        <div className="sticky top-[65px] z-40 bg-background w-full h-10 flex items-center justify-center">
          <h3>Posterior & Anterior</h3> 
        </div>
        <div className="flex mt-10 justify-center items-center gap-10">
          {exercises.map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              id={exercise.id}
              title={exercise.title}
              desc={exercise.desc}
            />
          ))}
        </div>
      </div>
    </>
  );
}
