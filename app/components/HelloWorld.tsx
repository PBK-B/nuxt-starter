import { defineComponent } from 'vue';

export default defineComponent({
  setup() {
    const { myLayer } = useAppConfig()
    return () => {
      return <div>
        <h1>Hello World!</h1>
        <pre>{JSON.stringify(myLayer, null, "\t")}</pre>
      </div>;
    };
  },
});