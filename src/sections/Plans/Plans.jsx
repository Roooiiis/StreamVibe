import Section from "@/layouts/Section";
import Grid from "@/components/Grid";
import PlanGroups from "./PlanGroups.js";
import PlanCard from "@/components/PlanCard/index.js";

const Plans = () => {
  return (
    <Section
      title="Choose the plan that's right for you"
      titleId="plansId"
      description="Join StreamVibe and select from our flexible subscription options tailored to suit your viewing preferences. Get ready for non-stop entertainment!"
    >
      <Grid columns={3}>
        {PlanGroups[0].items.map((planItem, index) => (
          <PlanCard
            {...planItem}
            key={index}
          />
        ))}
      </Grid>
    </Section>
  )
}

export default Plans;