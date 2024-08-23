// "use client";

import Breadcrumbs from "@components/breadcrumb";
import GlobalSection from "@components/globalSection";
import React, { useEffect } from "react";

const RefundPolicy = () => {
  // useEffect(() => {
  //   window.scrollTo({
  //     top: 0,
  //     behavior: "smooth",
  //   });
  // }, []);
  return (
    <div className="mx-3 lg:mx-auto mb-96">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle="Refund Policy" />
      </div>
      <GlobalSection className="px-3 lg:px-0">
        <div>
          <div className="mt-10 ">
            <h1 className="text-3xl font-semibold ">
              KGS Store - Refund Policy
            </h1>
          </div>
          {/* <div className="mt-12 w-full lg:w-11/12">
            <p>
              Lorem ipsum dolor sit amet consectetur. Purus mattis ipsum
              tincidunt vivamus integer blandit ac. Sit et adipiscing cursus
              mauris dui facilisis aliquet erat. Eu mi vitae ultrices at amet
              enim amet consectetur viverra. Enim venenatis turpis risus
              fermentum. Ut egestas rhoncus eget enim nibh lectus pharetra.
              Auctor consequat sed vivamus tempus vitae et. Arcu lorem
              pellentesque vel odio. Faucibus rhoncus scelerisque sed porttitor.
              Diam tempus consequat parturient eget. Gravida pretium faucibus
              donec eu sed id orci suspendisse massa. Accumsan netus aenean
              lorem in aliquet non ante. Velit convallis fermentum iaculis
              consequat tellus. Lorem sit pellentesque libero cras eu. Facilisi
              velit et massa aenean sed vestibulum eget ultrices. Nisl lobortis
              pellentesque id enim ultricies. Turpis tellus at arcu in eget
              viverra. Porta vitae egestas rhoncus venenatis porttitor
              condimentum. Dictum cras sem eu diam diam volutpat elit turpis
              placerat. Et vitae arcu mollis ac faucibus fermentum scelerisque
              ultrices. Purus semper tellus risus quis quisque donec. Sed mauris
              nulla ultrices sodales quis nec mauris. Euismod at arcu aliquam
              senectus. Ultricies in dignissim lacinia gravida hendrerit at
              ultrices. Tempor volutpat ornare a auctor quis. Congue tortor
              molestie nunc nunc etiam. Cum turpis pellentesque vitae turpis.
              Quisque blandit enim adipiscing malesuada. A nunc in hendrerit
              massa gravida facilisi. Montes egestas at fermentum velit posuere.
              Scelerisque diam dignissim orci tellus vulputate massa risus in.
              Sed nunc lectus at quam condimentum viverra. Amet ligula cursus
              lacinia magnis. Eu enim nunc purus sapien pellentesque. Urna
              aliquet porttitor sed ut. Sit purus sit euismod amet morbi. In
              etiam volutpat sit vitae risus sem. Magna justo eget vitae risus
              varius gravida. Imperdiet tincidunt pellentesque eget ultrices
              viverra eu vel.
            </p>

            <p className="mt-10">
              Lorem ipsum dolor sit amet consectetur. Purus mattis ipsum
              tincidunt vivamus integer blandit ac. Sit et adipiscing cursus
              mauris dui facilisis aliquet erat. Eu mi vitae ultrices at amet
              enim amet consectetur viverra. Enim venenatis turpis risus
              fermentum. Ut egestas rhoncus eget enim nibh lectus pharetra.
              Auctor consequat sed vivamus tempus vitae et. Arcu lorem
              pellentesque vel odio. Faucibus rhoncus scelerisque sed porttitor.
              Diam tempus consequat parturient eget. Gravida pretium faucibus
              donec eu sed id orci suspendisse massa. Accumsan netus aenean
              lorem in aliquet non ante. Velit convallis fermentum iaculis
              consequat tellus. Lorem sit pellentesque libero cras eu. Facilisi
              velit et massa aenean sed vestibulum eget ultrices. Nisl lobortis
              pellentesque id enim ultricies. Turpis tellus at arcu in eget
              viverra. Porta vitae egestas rhoncus venenatis porttitor
              condimentum. Dictum cras sem eu diam diam volutpat elit turpis
              placerat. Et vitae arcu mollis ac faucibus fermentum scelerisque
              ultrices. Purus semper tellus risus quis quisque donec. Sed mauris
              nulla ultrices sodales quis nec mauris. Euismod at arcu aliquam
              senectus. Ultricies in dignissim lacinia gravida hendrerit at
              ultrices. Tempor volutpat ornare a auctor quis. Congue tortor
              molestie nunc nunc etiam. Cum turpis pellentesque vitae turpis.
              Quisque blandit enim adipiscing malesuada. A nunc in hendrerit
              massa gravida facilisi. Montes egestas at fermentum velit posuere.
              Scelerisque diam dignissim orci tellus vulputate massa risus in.
              Sed nunc lectus at quam condimentum viverra. Amet ligula cursus
              lacinia magnis. Eu enim nunc purus sapien pellentesque. Urna
              aliquet porttitor sed ut. Sit purus sit euismod amet morbi. In
              etiam volutpat sit vitae risus sem. Magna justo eget vitae risus
              varius gravida. Imperdiet tincidunt pellentesque eget ultrices
              viverra eu vel.
            </p>

            <p className="mt-10">
              Lorem ipsum dolor sit amet consectetur. Purus mattis ipsum
              tincidunt vivamus integer blandit ac. Sit et adipiscing cursus
              mauris dui facilisis aliquet erat. Eu mi vitae ultrices at amet
              enim amet consectetur viverra. Enim venenatis turpis risus
              fermentum. Ut egestas rhoncus eget enim nibh lectus pharetra.
              Auctor consequat sed vivamus tempus vitae et. Arcu lorem
              pellentesque vel odio. Faucibus rhoncus scelerisque sed porttitor.
              Diam tempus consequat parturient eget. Gravida pretium faucibus
              donec eu sed id orci suspendisse massa. Accumsan netus aenean
              lorem in aliquet non ante. Velit convallis fermentum iaculis
              consequat tellus. Lorem sit pellentesque libero cras eu. Facilisi
              velit et massa aenean sed vestibulum eget ultrices. Nisl lobortis
              pellentesque id enim ultricies. Turpis tellus at arcu in eget
              viverra. Porta vitae egestas rhoncus venenatis porttitor
              condimentum. Dictum cras sem eu diam diam volutpat elit turpis
              placerat. Et vitae arcu mollis ac faucibus fermentum scelerisque
              ultrices. Purus semper tellus risus quis quisque donec. Sed mauris
              nulla ultrices sodales quis nec mauris. Euismod at arcu aliquam
              senectus. Ultricies in dignissim lacinia gravida hendrerit at
              ultrices. Tempor volutpat ornare a auctor quis. Congue tortor
              molestie nunc nunc etiam. Cum turpis pellentesque vitae turpis.
              Quisque blandit enim adipiscing malesuada. A nunc in hendrerit
              massa gravida facilisi. Montes egestas at fermentum velit posuere.
              Scelerisque diam dignissim orci tellus vulputate massa risus in.
              Sed nunc lectus at quam condimentum viverra. Amet ligula cursus
              lacinia magnis. Eu enim nunc purus sapien pellentesque. Urna
              aliquet porttitor sed ut. Sit purus sit euismod amet morbi. In
              etiam volutpat sit vitae risus sem. Magna justo eget vitae risus
              varius gravida. Imperdiet tincidunt pellentesque eget ultrices
              viverra eu vel.
            </p>
          </div> */}
        </div>
      </GlobalSection>
    </div>
  );
};

export default RefundPolicy;
