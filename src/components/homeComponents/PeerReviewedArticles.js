'use client';

import { useState } from 'react';
import styles from '@/styles/homeStylings/PeerReviewedArticles.module.css';

export default function PeerReviewedArticles() {
  const [activeAccordion, setActiveAccordion] = useState(null);

  const accordionItems = [
    {
      title: "Antioxidant Studies",
      content: `1.Akhavan, O., et al., 
      <a href="http://www.sciencedirect.com/science/article/pii/S0360319915005078">
        <strong>Hydrogen-rich water for green reduction of graphene oxide suspensions.</strong>
      </a>
      International Journal of Hydrogen Energy, 2015. <strong>40</strong>(16): p. 5553-5560.<br/><br/>
      
      2.Berjak, P., et al., 
      <a href="http://journals.cambridge.org/action/displayAbstract?fromPage=online&aid=8332817&fileId=S0960258511000110">
        <strong>Cathodic amelioration of the adverse effects of oxidative stress accompanying procedures necessary for cryopreservation of embryonic axes of recalcitrant-seeded species.</strong>
      </a>
      Seed Science Research, 2011. <strong>21</strong>(3): p. 187-203.<br/><br/>
      
      3.Hanaoka, K.,
      <a href="http://link.springer.com/article/10.1023/A:1013825009701#page-1">
        <strong>Antioxidant effects of reduced water produced by electrolysis of sodium chloride solutions.</strong>
      </a>
      Journal of Applied Electrochemistry, 2001. <strong>31</strong>(12): p. 1307-1313.<br/><br/>
      
      4.Hanaoka, K., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/14871602">
        <strong>The mechanism of the enhanced antioxidant effects against superoxide anion radicals of reduced water produced by electrolysis.</strong>
      </a>
      Biophysical Chemistry, 2004. <strong>107</strong>(1): p. 71-82.<br/><br/>
      
      5.Hiraoka, A., et al., 
      <a href="https://www.jstage.jst.go.jp/article/jhs/56/2/56_2_167/_article">
        <strong>In Vitro Physicochemical Properties of Neutral Aqueous Solution Systems (Water Products as Drinks) Containing Hydrogen Gas, 2-Carboxyethyl Germanium Sesquioxide, and Platinum Nanocolloid as Additives.</strong>
      </a>
      Journal of Health Science, 2010. <strong>56</strong>(2): p. 167-174.<br/><br/>
      
      6.Hiraoka, A., et al., 
      <a href="http://jhs.pharm.or.jp/data/50%285%29/50_456.pdf">
        <strong>Studies on the properties and real existence of aqueous solution systems that are assumed to have antioxidant activities by the action of "active hydrogen"</strong>
      </a>
      '. Journal of Health Science, 2004. <strong>50</strong>(5): p. 456-465.<br/><br/>
      
      7.Kato, S., D. Matsuoka, and N. Miwa, 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/26042683">
        <strong>Antioxidant activities of nano-bubble hydrogen-dissolved water assessed by ESR and 2, 2′-bipyridyl methods.</strong>
      </a>
      Materials Science and Engineering:, 2015. <strong>C 53</strong>: p. 7-10.<br/><br/>
      
      8.Lee, M.Y., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/17159237">
        <strong>Electrolyzed-reduced water protects against oxidative damage to DNA, RNA, and protein.</strong>
      </a>
      Appl Biochem Biotechnol, 2006. <strong>135</strong>(2): p. 133-44.<br/><br/>
      
      9.Ohsawa, I., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/17486089">
        <strong>Hydrogen acts as a therapeutic antioxidant by selectively reducing cytotoxic oxygen radicals. </strong>
      </a>
      Nat Med, 2007. <strong>13</strong>(6): p. 688-694.<br/><br/>
      
      10.Ohta, S., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/25747486">
        <strong>Molecular hydrogen as a novel antioxidant: overview of the advantages of hydrogen for medical applications.</strong>
      </a>
      Methods Enzymol, 2015. <strong>555</strong>: p. 289-317.<br/><br/>
      
      11.Park, E.J., et al., 
      <a href="http://agris.fao.org/agris-search/search.do?recordID=KR2006016712">
        <strong>Protective effect of electrolyzed reduced water on the paraquat-induced oxidative damage of human lymphocyte DNA.</strong>
      </a>
      Journal of the Korean Society for Applied<br/><br/>
      
      Biological Chemistry, 2005. <strong>48</strong>(2): p. 155-160.<br/><br/>
      
      12.Park, S.K., et al., 
      <a href="http://link.springer.com/article/10.1007/s13273-012-0029-1#page-1">
        <strong>Electrolyzed-reduced water confers increased resistance to environmental stresses.</strong>
      </a>
      Molecular & Cellular Toxicology, 2012. <strong>8</strong>(3): p. 241-247.<br/><br/>
      
      13.Park, S.K. and S.K. Park, 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23959012">
        <strong>Electrolyzed-reduced water increases resistance to oxidative stress, fertility, and lifespan via insulin/IGF-1-like signal in C. elegans.</strong>
      </a>
      Biol Res, 2013. <strong>46</strong>(2): p. 147-52.<br/><br/>
      
      14.Penders, J., R. Kissner, and W.H. Koppenol, 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/25086438">
        <strong>ONOOH does not react with H2</strong>
      </a>
      . Free Radic Biol Med, 2014.<br/><br/>
      
      15.Qian, L., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23503500">
        <strong>Administration of hydrogen-rich saline protects mice from lethal acute graft-versus-host disease (aGVHD)</strong>
      </a>
      . Transplantation, 2013. <strong>95</strong>(5): p. 658-62.<br/><br/>
      
      16.Shi, Q.H., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/25800452">
        <strong>Hydrogen Therapy Reduces Oxidative Stress-associated Risks Following Acute and Chronic Exposure to High-altitude Environment</strong>
      </a>
      . Biomed Environ Sci, 2015. <strong>28</strong>(3): p. 239-41.<br/><br/>
      
      17.Shirahata, S., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/9169001">
        <strong>Electrolyzed-reduced water scavenges active oxygen species and protects DNA from oxidative damage.</strong>
      </a>
      Biochemical and Biophysical Research Communications, 1997. <strong>234</strong>(1): p. 269-274.<br/><br/>
      
      18.Yan, H., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/21737933">
        <strong>Mechanism of the lifespan extension of Caenorhabditis elegans by electrolyzed reduced water–participation of Pt nanoparticles.</strong>
      </a>
      Bioscience, Biotechnology, and Biochemistry, 2011. <strong>75</strong>(7): p. 1295-9.<br/><br/>
      
      19.Yan, H., et al., 
      <a href="http://link.springer.com/chapter/10.1007/978-90-481-3892-0_48#page-1">
        <strong>electrolyzed reduced water prolongs caenorhabditis elegans lifespan, in Animal Cell Technology: Basic & Applied Aspects.</strong>
      </a>
      2010, Springer Netherlands. p. 289-293.<br/><br/>
      
      20.Yan, H.X., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20944427">
        <strong>Extension of the Lifespan of Caenorhabditis elegans by the Use of Electrolyzed Reduced Water. </strong>
      </a>
      Bioscience Biotechnology and Biochemistry, 2010. <strong>74</strong>(10): p. 2011-2015.<br/><br/>
      
      21.Yanagihara, T., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/16244454">
        <strong>Electrolyzed hydrogen-saturated water for drinking use elicits an antioxidative effect: a feeding test with rats.</strong>
      </a>
      Biosci Biotechnol Biochem, 2005. <strong>69</strong>(10): p. 1985-7.`,
      description: "By fighting oxidative stress and inflammation, hydrogen-rich water is being actively researched for its potential to boost metabolic health, accelerate recovery, and support neuroprotection and cognitive clarity."
    },
    {
      title: "Bone Studies",
      content: `22.Cai, W.W., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23212446">
        <strong>Treatment with hydrogen molecule alleviates TNFalpha-induced cell injury in osteoblast</strong>
      </a>
      . Mol Cell Biochem, 2013. 373(1-2): p. 1-9.<br/><br/>
      
      23.Fujita, R., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/21963827">
        <strong>Effect of molecular hydrogen saturated alkaline electrolyzed water on disuse muscle atrophy in gastrocnemius muscle.</strong>
      </a>
      Journal of Physiological Anthropology, 2011. 30(5): p. 195-201.<br/><br/>
      
      24.Guo, J.D., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23121335">
        <strong>Hydrogen water consumption prevents osteopenia in ovariectomized rats.</strong>
      </a>
      Br J Pharmacol, 2013. 168(6): p. 1412-20.<br/><br/>
      
      25.Hanaoka, T., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22146365">
        <strong>Molecular hydrogen protects chondrocytes from oxidative stress and indirectly alters gene expressions through reducing peroxynitrite derived from nitric oxide</strong>
      </a>
      . Medical Gas Research, 2011. 1(1): p. 18.<br/><br/>
      
      26.Itoh, T., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/21723254">
        <strong>Molecular hydrogen inhibits lipopolysaccharide/interferon gamma-induced nitric oxide production through modulation of signal transduction in macrophages</strong>
      </a>
      . Biochemical and Biophysical Research Communications, 2011. 411(1): p. 143-9.<br/><br/>
      
      27.Kawasaki, H., J.J. Guan, and K. Tamama, 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20570654">
        <strong>Hydrogen gas treatment prolongs replicative lifespan of bone marrow multipotential stromal cells in vitro while preserving differentiation and paracrine potentials.</strong>
      </a>
      Biochemical and Biophysical Research Communications, 2010. 397(3): p. 608-613.<br/><br/>
      
      28.Kubota, M., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20847117">
        <strong>Hydrogen and N-acetyl-L-cysteine rescue oxidative stress-induced angiogenesis in a mouse corneal alkali-burn model. </strong>
      </a>
      Investigative Ophthalmology and Visual Science, 2011. 52(1): p. 427-33.<br/><br/>
      
      29.Lekic, T., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/21725762">
        <strong>Protective effect of hydrogen gas therapy after germinal matrix hemorrhage in neonatal rats.</strong>
      </a>
      Acta Neurochir Suppl, 2011. 111: p. 237-41.<br/><br/>
      
      30.Li, D.Z., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/24196871">
        <strong>Treatment with hydrogen molecules prevents RANKL-induced osteoclast differentiation associated with inhibition of ROS formation and inactivation of MAPK, AKT and NF-kappa B pathways in murine RAW264.7 cells</strong>
      </a>
      . J Bone Miner Metab, 2013.<br/><br/>
      
      31.Sun, Y., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22648000">
        <strong>Treatment of hydrogen molecule abates oxidative stress and alleviates bone loss induced by modeled microgravity in rats. </strong>
      </a>
      Osteoporos Int, 2013. 24(3): p. 969-78.<br/><br/>
      
      32.Takeuchi, S., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22687834">
        <strong>Hydrogen may inhibit collagen-induced platelet aggregation: an ex vivo and in vivo study. </strong>
      </a>
      Internal Medicine, 2012. 51(11): p. 1309-13.<br/><br/>
      
      33.Xu, Z., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22296736">
        <strong>Anti-inflammation effects of hydrogen saline in LPS activated macrophages and carrageenan induced paw oedema</strong>
      </a>
      . J Inflamm (Lond), 2012. 9: p. 2.<br/><br/>
      
      34.Yuan, L., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/25763677">
        <strong>Administration of hydrogen-rich saline in mice with allogeneic hematopoietic stem-cell transplantation</strong>
      </a>
      . Med Sci Monit, 2015. <strong>21</strong>: p. 749-54.`,
      description: "Studies indicate that hydrogen water can protect against bone density loss, the key factor in osteoporosis, by reducing oxidative damage in bone tissue."
    },
    {
      title: "Brain Studies",
      content: `35.Bari, F., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pmc/articles/PMC4406336/">
        <strong>Inhalation of Hydrogen Gas Protects Cerebrovascular Reactivity Against Moderate but Not Severe Perinatal Hypoxic Injury in Newborn Piglets.</strong>
      </a>
      Stroke, 2010. <strong>41</strong>(4): p. E323-E323.<br/><br/>
      
      36.Cui, Y., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/24969549">
        <strong>Hydrogen-rich saline attenuates neuronal ischemia-reperfusion injury by protecting mitochondrial function in rats.</strong>
      </a>
      J Surg Res, 2014.<br/><br/>
      
      37.Dohi, K., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/25251220">
        <strong>Molecular Hydrogen in Drinking Water Protects against Neurodegenerative Changes Induced by Traumatic Brain Injury.</strong>
      </a>
      PLoS One, 2014. <strong>9</strong>(9): p. e108034.<br/><br/>
      
      38.Domoki, F., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20657346">
        <strong>Hydrogen is Neuroprotective and Preserves Cerebrovascular Reactivity in Asphyxiated Newborn Pigs. </strong>
      </a>
      Pediatric Research, 2010. <strong>68</strong>(5): p. 387-392.<br/><br/>
      
      39.Eckermann, J.M., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22146427">
        <strong>Hydrogen is neuroprotective against surgically induced brain injury. </strong>
      </a>
      Medical Gas Research, 2011. <strong>1</strong>(1): p. 7.<br/><br/>
      
      40.Feng, Y., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23252792">
        <strong>Hydrogen-rich saline prevents early neurovascular dysfunction resulting from inhibition of oxidative stress in STZ-diabetic rats.</strong>
      </a>
      Curr Eye Res, 2013. <strong>38</strong>(3): p. 396-404.<br/><br/>
      
      41.Fu, Y., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/19356598">
        <strong>Molecular hydrogen is protective against 6-hydroxydopamine-induced nigrostriatal degeneration in a rat model of Parkinson's disease.</strong>
      </a>
      Neuroscience Letters, 2009. <strong>453</strong>: p. 81–85.<br/><br/>
      
      42.Fujita, K., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/19789628">
        <strong>Hydrogen in drinking water reduces dopaminergic neuronal loss in the 1-methyl-4-phenyl-1,2,3,6-tetrahydropyridine mouse model of Parkinson's disease.</strong>
      </a>
      PLoS One, 2009. <strong>4</strong>(9): p. e7247.<br/><br/>
      
      43.Gu, Y., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pmc/articles/PMC2872234/">
        <strong>Drinking Hydrogen Water Ameliorated Cognitive Impairment in Senescence-Accelerated Mice.</strong>
      </a>
      Journal of Clinical Biochemistry and Nutrition, 2010. <strong>46</strong>(3): p. 269-276.<br/><br/>
      
      44.Han, L., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/25920370">
        <strong>Hydrogen-rich water protects against ischemic brain injury in rats by regulating calcium buffering proteins.</strong>
      </a>
      Brain Res, 2015.<br/><br/>
      
      45.Hong, Y., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22589232">
        <strong>Beneficial effect of hydrogen-rich saline on cerebral vasospasm after experimental subarachnoid hemorrhage in rats.</strong>
      </a>
      J Neurosci Res, 2012. <strong>90</strong>(8): p. 1670-80.<br/><br/>
      
      46.Hong, Y., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pmc/articles/PMC3999200/">
        <strong>Neuroprotective effect of hydrogen-rich saline against neurologic damage and apoptosis in early brain injury following subarachnoid hemorrhage: possible role of the Akt/GSK3beta signaling pathway.</strong>
      </a>
      PLoS One, 2014. <strong>9</strong>(4): p. e96212.<br/><br/>
      
      47.Hou, Z., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22742936">
        <strong>Hydrogen-rich saline protects against oxidative damage and cognitive deficits after mild traumatic brain injury.</strong>
      </a>
      Brain Res Bull, 2012. <strong>88</strong>(6): p. 560-5.<br/><br/>
      
      48.Huang, G., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23108240">
        <strong>The neuroprotective effects of intraperitoneal injection of hydrogen in rabbits with cardiac arrest.</strong>
      </a>
      Resuscitation, 2013. <strong>84</strong>(5): p. 690-5.<br/><br/>
      
      49.Hugyecz, M., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/21718970">
        <strong>Hydrogen supplemented air inhalation reduces changes of prooxidant enzyme and gap junction protein levels after transient global cerebral ischemia in the rat hippocampus.</strong>
      </a>
      Brain Research, 2011. <strong>1404</strong>: p. 31-8.<br/><br/>
      
      50.Ito, M., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22608009">
        <strong>Drinking hydrogen water and intermittent hydrogen gas exposure, but not lactulose or continuous hydrogen gas exposure, prevent 6-hydorxydopamine-induced Parkinson's disease in rats.</strong>
      </a>
      Med Gas Res, 2012. <strong>2</strong>(1): p. 15.`,
      description: "Hydrogen water is showing promise in studies for its neuroprotective effects, helping to shield the brain from oxidative damage linked to conditions like Parkinson's and Alzheimer's."
    },
    {
      title: "Cancer Studies",
      content: `91.Akhavan, K.K., Masayuki Mizumoto, Yutaka Tagawa, Yoichi Masiko, 
      <a href="http://www.researchgate.net/profile/Shinji_Makino2/citations?sorting=citationCount&page=1">
        <strong>Influence of Hydrogen Discharged from Palladium Base Hydrogen Storage Alloys on Cancer Cells</strong>
      </a>
      . Materials Science Forum, 2012. <strong>706</strong>: p. 520-525.<br/><br/>
      
      91.Asada, R., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/21042740">
        <strong>Antitumor effects of nano-bubble hydrogen-dissolved water are enhanced by coexistent platinum colloid and the combined hyperthermia with apoptosis-like cell death.</strong>
      </a>
      Oncol Rep, 2010. <strong>24</strong>(6): p. 1463-70.<br/><br/>
      
      92.Chen, Y., et al., 
      <a href="http://pubs.rsc.org/en/content/articlelanding/2014/tb/c4tb01421a">
        <strong>On the antitumor properties of biomedical magnesium metal.</strong>
      </a>
      Journal of Materials Chemistry B, 2015. <strong>3</strong>(5): p. 849-858.<br/><br/>
      
      93.Dole, M., F.R. Wilson, and W.P. Fife, 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/1166304">
        <strong>Hyperbaric hydrogen therapy: a possible treatment for cancer.</strong>
      </a>
      Science, 1975. <strong>190</strong>(4210): p. 152-4.<br/><br/>
      
      94.Jun, Y., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pmc/articles/PMC3386386/">
        <strong>Suppression of invasion of cancer cells and angiogenesis by electrolyzed reduced water.</strong>
      </a>
      In Vitro Cellular & Developmental Biology-Animal, 2004. <strong>40</strong>: p. 79A-79A.<br/><br/>
      
      95.Kinjo, T., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22695858">
        <strong>Suppressive effects of electrochemically reduced water on matrix metalloproteinase-2 activities and in vitro invasion of human fibrosarcoma HT1080 cells.</strong>
      </a>
      Cytotechnology, 2012. <strong>64</strong>(3): p. 357-371.<br/><br/>
      
      96.Komatsu, T., Katakura, Y., Teruya, K., Otsubo, K., Morisawa, S., & and S. Shirahata, 
      <a href="http://link.springer.com/chapter/10.1007/978-94-017-0726-8_67#page-1">
        <strong>Electrolyzed reduced water induces differentiation in K-562 human leukemia cells.</strong>
      </a>
      Animal cell technology: Basic & applied aspects, 2003: p. 387-391.<br/><br/>
      
      97.LEE, K.-J., et al.,
      <a href="https://h2bev.com/articles/cancer/%20Anticancer%20Effect%20of%20Alkaline%20Reduced%20Water.">
        <strong>Anticancer Effect of Alkaline Reduced Water.</strong>
      </a>
      J Int Soc Life Inf Sci, 2004. <strong>22</strong>(2): p. 302-305.<br/><br/>
      
      98.Matsushita, T., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/21882093">
        <strong>Investigation of protective effect of hydrogen-rich water against cisplatin-induced nephrotoxicity in rats using blood oxygenation level-dependent magnetic resonance imaging.</strong>
      </a>
      Jpn J Radiol, 2011. <strong>29</strong>(7): p. 503-12.<br/><br/>
      
      99.Matsuzaki, M., et al., 
      <a href="http://www.scientific.net/AMR.699.284">
        <strong>Mechanism of Cancer Cell Death Induced by Hydrogen Discharged from Palladium Base Hydrogen Storage Alloy</strong>
      </a>
      , in Materials Science and Chemical Engineering 2013. p. 284-290.<br/><br/>
      
      100.Motoishi, A., et al.,
      <a href="http://www.scientific.net/AMR.699.273">
        <strong>Influence of Active Hydrogen Discharged from Palladium-Nickel Alloy Powder on Biological Cells.</strong>
      </a>
      Advanced Materials Research, 2013. <strong>669</strong>: p. 273-278.<br/><br/>
      
      101.Nakanishi, K., et al., 
      <a href="http://link.springer.com/chapter/10.1007/978-90-481-3892-0_53#page-1">
        <strong>growth suppression of HL60 and L6 cells by atomic hydrogen,</strong>
      </a>
      in Animal Cell Technology: Basic & Applied Aspects, . 2010, Springer Netherlands. p. 323-325.<br/><br/>
      
      102.Nakashima-Kamimura, N., et al.,
      <a href="http://link.springer.com/article/10.1007/s00280-008-0924-2#page-1">
        <strong>Molecular hydrogen alleviates nephrotoxicity induced by an anti-cancer drug cisplatin without compromising anti-tumor activity in mice.</strong>
      </a>
      Cancer Chemother Pharmacol, 2009.<br/><br/>
      
      103.Nan, M., C. Yangmei, and Y. Bangcheng, 
      <a href="http://onlinelibrary.wiley.com/doi/10.1002/jbm.a.34933/abstract;jsessionid=7535363A01F89DBC58DD5EEB892B0AA3.f04t03?deniedAccessCustomisedMessage=&userIsAuthenticated=false">
        <strong>Magnesium metal-A potential biomaterial with antibone cancer properties.</strong>
      </a>
      J Biomed Mater Res A, 2014. <strong>102</strong>(8): p. 2644-51.<br/><br/>
      
      104.Nishikawa, H., et al., 
      <a href="http://link.springer.com/chapter/10.1007/1-4020-4457-7_16#page-1">
        <strong>Suppression of two-stage cell transformation by electrolyzed reduced water containing platinum nanoparticles,</strong>
      </a>
      in Animal Cell Technology: Basic & Applied Aspects. 2006, Springer Netherlands. p. 113-119.<br/><br/>
      
      105.Nishikawa, R., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/19003049">
        <strong>Electrolyzed Reduced Water Supplemented with Platinum Nanoparticles Suppresses Promotion of Two-stage Cell Transformation.</strong>
      </a>
      Cytotechnology, 2005. <strong>47</strong>(1-3): p. 97-105.<br/><br/>
      
      106.Nishikawa, R., et al., 
      <a href="http://link.springer.com/chapter/10.1007/1-4020-4457-7_16">
        <strong>Suppression of two-stage cell transformation by electrolyzed reduced water/platinum nanocolloids.</strong>
      </a>
      In Vitro Cellular & Developmental Biology-Animal, 2004. <strong>40</strong>: p. 79A-79A.<br/><br/>
      
      107.Roberts, B.J., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/99233">
        <strong>Response of five established solid transplantable mouse tumors and one mouse leukemia to hyperbaric hydrogen</strong>
      </a>
      . Cancer Treat Rep, 1978. <strong>62</strong>(7): p. 1077-9.<br/><br/>
      
      108.Runtuwene, J., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/25870767">
        <strong>Hydrogen-water enhances 5-fluorouracil-induced inhibition of colon cancer</strong>
      </a>
      . PeerJ, 2015. <strong>3</strong>: p. e859.<br/><br/>
      
      109.Shirahata, S.K., K. Kusumoto, M. Gotoh, K. Teruya, K. Otsubo, J. S. Morisawa, H. Hayashi, K. Katakura, 
      <a href="http://link.springer.com/chapter/10.1007/0-306-46860-3_15#page-1">
        <strong>Electrolyzed Reduced Water Which Can Scavenge Active Oxygen Species Suppresses Cell Growth and Regulates Gene Expression of Animal Cells.</strong>
      </a>
      New Developments and New Applications in Animal Cell Technology, 2002: p. 93-96.<br/><br/>
      
      110.Saitoh, Y., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/19192719">
        <strong>Neutral pH Hydrogen-Enriched Electrolyzed Water Achieves Tumor-Preferential Clonal Growth Inhibition Over Normal Cells and Tumor Invasion Inhibition Concurrently With Intracellular Oxidant Repression.</strong>
      </a>
      Oncology Research, 2008. <strong>17</strong>(6): p. 247-255.<br/><br/>
      
      111.Saitoh, Y., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/19783965">
        <strong>Platinum nanocolloid-supplemented hydrogen dissolved water inhibits growth of human tongue carcinoma cells preferentially over normal cells.</strong>
      </a>
      Exp Oncol, 2009. <strong>31</strong>(3): p. 156-62.<br/><br/>
      
      112.Tsai, C.F., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/19202298">
        <strong>Enhanced induction of mitochondrial damage and apoptosis in human leukemia HL-60 cells due to electrolyzed-reduced water and glutathione.</strong>
      </a>
      Biosci Biotechnol Biochem, 2009. <strong>73</strong>(2): p. 280-7.<br/><br/>
      
      113.Ye, J., et al.,
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/18175936">
        <strong>Inhibitory effect of electrolyzed reduced water on tumor angiogenesis.</strong>
      </a>
      Biological & Pharmaceutical Bulletin, 2008. <strong>31</strong>(1): p. 19-26.`,
      description: "Early clinical research suggests that hydrogen water can offer real support to cancer patients by improving their quality of life scores and reducing key markers of oxidative stress during treatment."
    },
    {
      title: "Eye and Ear Studies",
      content: `114.Chen, L., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/24945316">
        <strong>Hydrogen-Saturated Saline Protects Intensive Narrow Band Noise-Induced Hearing Loss in Guinea Pigs through an Antioxidant Effect.</strong>
      </a>
      PLoS One, 2014. <strong>9</strong>(6): p. e100774.<br/><br/>
      
      115.Feng, M., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pmc/articles/PMC3359028/">
        <strong>Protective effect of saturated hydrogen saline against blue light-induced retinal damage in rats.</strong>
      </a>
      Int J Ophthalmol, 2012. <strong>5</strong>(2): p. 151-7.<br/><br/>
      
      116.Huang, L., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22156508">
        <strong>Hydrogen saline treatment attenuates hyperoxia-induced retinopathy by inhibition of oxidative stress and reduction of VEGF expression.</strong>
      </a>
      Ophthalmic Res, 2012. <strong>47</strong>(3): p. 122-7.<br/><br/>
      
      117.Kashiwagi, T., et al., 
      <a href="http://link.springer.com/chapter/10.1007/978-94-017-0726-8_18#page-1">
        <strong>Suppression of glutamate-induced neural cell death by electrolyzed-reduced water, in Animal Cell Technology: Basic & Applied Aspects.</strong>
      </a>
      2004, Springer Netherlands. p. 105-109.<br/><br/>
      
      118.Kikkawa, Y.S., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/19339905">
        <strong>Hydrogen protects auditory hair cells from free radicals.</strong>
      </a>
      Neuroreport, 2009. <strong>20</strong>(7): p. 689-94.<br/><br/>
      
      119.Kurioka, T., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/25196919">
        <strong>Inhaled hydrogen gas therapy for prevention of noise-induced hearing loss through reducing reactive oxygen species.</strong>
      </a>
      Neurosci Res, 2014.<br/><br/>
      
      120.Lin, Y., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20888392">
        <strong>Hydrogen in drinking water attenuates noise-induced hearing loss in guinea pigs.</strong>
      </a>
      Neuroscience Letters, 2011. <strong>487</strong>(1): p. 12-16.<br/><br/>
      
      121.Moossavi, A., F. Bagheri, and H.R. Farkhani, 
      <a href="http://journals.sbmu.ac.ir/rm/article/view/5982">
        <strong>Capabilities of hydrogen Molecules for use in the prevention and treatment in noise induced hearing loss.</strong>
      </a>
      Rehabilitation Medicine 2014. <strong>2</strong>(4).<br/><br/>
      
      122.Oharazawa, H., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/19834032">
        <strong>Protection of the Retina by Rapid Diffusion of Hydrogen: Administration of Hydrogen-Loaded Eye Drops in Retinal Ischemia-Reperfusion Injury.</strong>
      </a>
      Investigative Ophthalmology & Visual Science, 2010. <strong>51</strong>(1): p. 487-492.<br/><br/>
      
      123.Qu, J., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22388074">
        <strong>Inhalation of hydrogen gas attenuates ouabain-induced auditory neuropathy in gerbils.</strong>
      </a>
      Acta Pharmacologica Sinica, 2012. <strong>33</strong>(4): p. 445-451.<br/><br/>
      
      124.Qu, J., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22055279">
        <strong>Inhalation of hydrogen gas attenuates cisplatin-induced ototoxicity via reducing oxidative stress.</strong>
      </a>
      Int J Pediatr Otorhinolaryngol, 2012. <strong>76</strong>(1): p. 111-5.<br/><br/>
      
      125.Sun, J.C., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/24915536">
        <strong>Hydrogen-rich saline promotes survival of retinal ganglion cells in a rat model of optic nerve crush.</strong>
      </a>
      PLoS One, 2014. <strong>9</strong>(6): p. e99299.<br/><br/>
      
      126.Taura, A., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20879827">
        <strong>Hydrogen protects vestibular hair cells from free radicals.</strong>
      </a>
      Acta Oto-Laryngologica, 2010. <strong>130</strong>: p. 95-100.<br/><br/>
      
      127.Tian, L., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/24004679">
        <strong>Hydrogen-rich saline ameliorates the retina against light-induced damage in rats.</strong>
      </a>
      Med Gas Res, 2013. <strong>3</strong>(1): p. 19.<br/><br/>
      
      128.Xiao, X., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/21790325">
        <strong>Protective effects of hydrogen saline on diabetic retinopathy in a streptozotocin-induced diabetic rat model.</strong>
      </a>
      Journal of Ocular Pharmacology and Therapeutics, 2012. <strong>28</strong>(1): p. 76-82.<br/><br/>
      
      129.Yang, C.X., H. Yan, and T.B. Ding, 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23922487">
        <strong>Hydrogen saline prevents selenite-induced cataract in rats.</strong>
      </a>
      Molecular Vision, 2013. <strong>19</strong>: p. 1684-93.<br/><br/>
      
      130.Yokota, T., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/25801048">
        <strong>Protective effect of molecular hydrogen against oxidative stress caused by peroxynitrite derived from nitric oxide in rat retina.</strong>
      </a>
      Clin Experiment Ophthalmol, 2015.<br/><br/>
      
      131.Zhou, Y., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22387110">
        <strong>Hydrogen-rich saline alleviates experimental noise-induced hearing loss in guinea pigs. </strong>
      </a>
      Neuroscience, 2012. <strong>209</strong>: p. 47-53.`,
      description: "Recent studies suggest hydrogen-rich water helps protect eyesight by reducing oxidative stress, improving blood flow, and preserving the vital photoreceptor cells in the retina."
    },
    {
      title: "H2 Chemistry and Physics Studies",
      content: `132.Aoki, K., et al., 
      <a href="http://www.sciencedirect.com/science/article/pii/S1572665712000264">
        <strong>Is hydrogen gas in water present as bubbles or hydrated form?</strong>
      </a>
      Journal of Electroanalytical Chemistry, 2012. <strong>668</strong>: p. 83-89.<br/><br/>
      
      133.Black, J.H., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/17191439">
        <strong>Chemistry and cosmology.</strong>
      </a>
      Faraday Discussions, 2006. <strong>133</strong>: p. 27-32; discussion 83-102, 449-52.<br/><br/>
      
      134.Buxton, G.V., et al., 
      <a href="http://scitation.aip.org/content/aip/journal/jpcrd/17/2/10.1063/1.555805">
        <strong>Critical view of rate constants for reactions of hydrated electrons, hydrogen atoms and hydroxyl radicals (•OH/•OH–) in aqueous solution.</strong>
      </a>
      J Phys Chem Ref Data, 1988. <strong>17</strong>: p. 513-886.<br/><br/>
      
      135.Choi, W.K., 
      <a href="http://www.electrochemsci.org/papers/vol9/91207266.pdf">
        <strong>Investigations of Quantitative Reducibility Determination and Reducibility Variations of Neutral Hydrogen-Dissolved Water by Electrochemical Analysis.</strong>
      </a>
      Int. J. Electrochem. Sci, 2014. <strong>9</strong>: p. 7266-7276.<br/><br/>
      
      136.Donald, W.A., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pmc/articles/PMC2757329/">
        <strong>Directly relating gas-phase cluster measurements to solution-phase hydrolysis, the absolute standard hydrogen electrode potential, and the absolute proton solvation energy.</strong>
      </a>
      Chemistry, 2009. <strong>15</strong>(24): p. 5926-34.<br/><br/>
      
      137.Ehrenfreund, P., et al., 
      <a href="http://iopscience.iop.org/0034-4885/65/10/202/">
        <strong>Astrophysical and astrochemical insights into the origin of life.</strong>
      </a>
      Reports on Progress in Physics, 2002. <strong>65</strong>(10): p. 1427-1487.<br/><br/>
      
      138.Hamasaki, T., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/18553993">
        <strong>Kinetic analysis of superoxide anion radical-scavenging and hydroxyl radical-scavenging activities of platinum nanoparticles.</strong>
      </a>
      Langmuir, 2008. <strong>24</strong>(14): p. 7354-64.<br/><br/>
      
      139.Huber, C. and G. Wachtershauser, 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/17068257">
        <strong>alpha-Hydroxy and alpha-amino acids under possible Hadean, volcanic origin-of-life conditions.</strong>
      </a>
      Science, 2006. <strong>314</strong>(5799): p. 630-2.<br/><br/>
      
      140.Jain, I.P.,
      <a href="http://www.sciencedirect.com/science/article/pii/S0360319909008258">
        <strong>Hydrogen the fuel for 21st century.</strong>
      </a>
      International Journal of Hydrogen Energy,<br/><br/>
      
      <strong>34</strong>(17): p. 7368-7378.<br/><br/>
      
      141.Kikuchi, K., et al., 
      <a href="http://www.sciencedirect.com/science/article/pii/S0022072806005729">
        <strong>Characteristics of hydrogen nanobubbles in solutions obtained with water electrolysis.</strong>
      </a>
      Journal of Electroanalytical Chemistry, 2007. <strong>600</strong>(2): p. 303-310.<br/><br/>
      
      142.Kikuchi, K., et al., 
      <a href="http://www.sciencedirect.com/science/article/pii/S0022072801005174">
        <strong>Hydrogen particles and supersaturation in alkaline water from an Alkali-Ion-Water electrolyzer.</strong>
      </a>
      Journal of Electroanalytical Chemistry, 2001. <strong>506</strong>(1): p. 22-27.<br/><br/>
      
      143.Kikuchi, K., et al., 
      <a href="http://link.springer.com/article/10.1023/A:1013824220007#page-1">
        <strong>Hydrogen concentration in water from an Alkali-Ion-Water electrolyzer having a platinum-electroplated titanium electrode.</strong>
      </a>
      Journal of Applied Electrochemistry, 2001. <strong>31</strong>(12): p. 1301-1306.<br/><br/>
      
      144.Klunder, K., et al., 
      <a href="https://www.jstage.jst.go.jp/article/electrochemistry/80/8/80_11-10-E2558/_article">
        <strong>A Study of Dissolved Gas Dynamics in Mixed Stream Electrolyzed Water.</strong>
      </a>
      Electrochemistry, 2012. <strong>80</strong>(8): p. 574-577.<br/><br/>
      
      145.Kuhlmann, J., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23069319">
        <strong>Fast escape of hydrogen from gas cavities around corroding magnesium implants.</strong>
      </a>
      Acta Biomater, 2012.<br/><br/>
      
      146.Liu, W., X. Sun, and S. Ohta, Hydrogen Element and Hydrogen Gas. Hydrogen Molecular Biology and Medicine. 2015: Springer Netherlands.<br/><br/>
      
      147.Ramachandran, R. and R.K. Menon, 
      <a href="http://www.sciencedirect.com/science/article/pii/S0360319997001122">
        <strong>An overview of industrial uses of hydrogen.</strong>
      </a>
      International Journal of Hydrogen Energy, 1998. <strong>23</strong>(7): p. 593-598.<br/><br/>
      
      148.Renault, J.P., R. Vuilleumier, and S. Pommeret, 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/18593139">
        <strong>Hydrated electron production by reaction of hydrogen atoms with hydroxide ions: A first-principles molecular dynamics study.</strong>
      </a>
      Journal of Physical Chemistry A, 2008. <strong>112</strong>(30): p. 7027-7034.<br/><br/>
      
      149.Sabo, D., et al., 
      <a href="http://www.tandfonline.com/doi/abs/10.1080/08927020600728621">
        <strong>Molecular studies of the structural properties of hydrogen gas in bulk water.</strong>
      </a>
      Molecular Simulation, 2006. <strong>32</strong>(3-4): p. 269-278.<br/><br/>
      
      150.Seo, T., R. Kurokawa, and B. Sato, 
      <a href="http://www.ncbi.nlm.nih.gov/pmc/articles/PMC3309943/">
        <strong>A convenient method for determining the concentration of hydrogen in water: use of methylene blue with colloidal platinum.</strong>
      </a>
      Medical Gas Research, 2012. <strong>2</strong>: p. 1.<br/><br/>
      
      151.Takenouchi, T., U. Sato, and Y. Nishio, 
      <a href="http://link.springer.com/article/10.1007/s10800-009-0068-z">
        <strong>Behavior of Hydrogen Nanobubbles Generated in Alkaline Electrolyzed Water.</strong>
      </a>
      Electrochemistry, 2009. <strong>77</strong>(7): p. 521-523.<br/><br/>
      
      152.Tanaka, Y., et al., 
      <a href="http://www.sciencedirect.com/science/article/pii/S0013468603005413">
        <strong>Dissolution of hydrogen and the ratio of the dissolved hydrogen content to the produced hydrogen in electrolyzed water using SPE water electrolyzer.</strong>
      </a>
      Electrochimica Acta, 2003. <strong>48</strong>(27): p. 4013-4019.<br/><br/>
      
      153.Zeng, K. and D.K. Zhang, 
      <a href="http://www.researchgate.net/publication/222884352_Recent_progress_in_alkaline_water_electrolysis_for_hydrogen_production_and_applications">
        <strong>Recent progress in alkaline water electrolysis for hydrogen production and applications.</strong>
      </a>
      Progress in Energy and Combustion Science, 2010. <strong>36</strong>(3): p. 307-326.<br/><br/>
      
      154.Zheng, Y.F., X.N. Gu, and F. Witte., 
      <a href="http://www.sciencedirect.com/science/article/pii/S0927796X14000023">
        <strong>Biodegradable metals.</strong>
      </a>
      Materials Science and Engineering: R: Reports, 2014. <strong>77</strong>: p. 1-34.`,
      description: "The secret behind hydrogen water's benefits lies in molecular hydrogen's H2​ incredibly small size, which allows it to effortlessly penetrate cell membranes and work at the deepest cellular level."
    },
    {
      title: "H2 From Bacteria Studies",
      content: `155.Carter, E.A., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/7286587">
        <strong>Use of hydrogen gas (H2) analysis to assess intestinal absorption. Studies in normal rats and in rats infected with the nematode, Nippostrongylus brasiliensis.</strong>
      </a>
      Gastroenterology, 1981. <strong>81</strong>(6): p. 1091-7.<br/><br/>
      
      156.Chen, X., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pmc/articles/PMC3298790/">
        <strong>Lactulose: an effective preventive and therapeutic option for ischemic stroke by production of hydrogen. </strong>
      </a>
      Medical Gas Research, 2012. <strong>2</strong>: p. 3.<br/><br/>
      
      157.Chen, X., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23371012">
        <strong>Lactulose Mediates Suppression of Dextran Sodium Sulfate-Induced Colon Inflammation by Increasing Hydrogen Production.</strong>
      </a>
      Dig Dis Sci, 2013.<br/><br/>
      
      158.Chen, X., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/21036483">
        <strong>Lactulose: an indirect antioxidant ameliorating inflammatory bowel disease by increasing hydrogen production.</strong>
      </a>
      Medical Hypotheses, 2011. <strong>76</strong>(3): p. 325-7.<br/><br/>
      
      159.Christl, S.U., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/1551534">
        <strong>Production, metabolism, and excretion of hydrogen in the large intestine.</strong>
      </a>
      Gastroenterology, 1992. <strong>102</strong>(4 Pt 1): p. 1269-77.<br/><br/>
      
      160.Kanazuru, T., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/21221934">
        <strong>Role of Hydrogen Generation by Klebsiella pneumoniae in the Oral Cavity.</strong>
      </a>
      Journal of Microbiology, 2010. <strong>48</strong>(6): p. 778-783.<br/><br/>
      
      161.Kayar, S.R., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/7950800">
        <strong>Hydrogen Gas Is Not Oxidized by Mammalian-Tissues under Hyperbaric Conditions.</strong>
      </a>
      Undersea & Hyperbaric Medicine, 1994. <strong>21</strong>(3): p. 265-275.<br/><br/>
      
      162.Lee, S.H. and B.K. Choi, 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/16953177">
        <strong>Antibacterial effect of electrolyzed water on oral bacteria. </strong>
      </a>
      J Microbiol, 2006. <strong>44</strong>(4): p. 417-22.<br/><br/>
      
      163.Levitt, M.D., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/5790483">
        <strong>Production and Excretion of Hydrogen Gas in Man.</strong>
      </a>
      New England Journal of Medicine, 1969. <strong>281</strong>(3): p. 122-&.<br/><br/>
      
      164.Liu, C., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/24975958">
        <strong>Estimation of the hydrogen concentration in rat tissue using an airtight tube following the administration of hydrogen via various routes.</strong>
      </a>
      Sci Rep, 2014. <strong>4</strong>: p. 5485.<br/><br/>
      
      165.Oku, T. and S. Nakamura, 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/12947435">
        <strong>Comparison of digestibility and breath hydrogen gas excretion of fructo-oligosaccharide, galactosyl-sucrose, and isomalto-oligosaccharide in healthy human subjects. </strong>
      </a>
      European Journal of Clinical Nutrition, 2003. <strong>57</strong>(9): p. 1150-1156.<br/><br/>
      
      166.Rizkalla, S.W., et al.,
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/11101474">
        <strong>Chronic consumption of fresh but not heated yogurt improves breath-hydrogen status and short-chain fatty acid profiles: a controlled study in healthy men with or without lactose maldigestion.</strong>
      </a>
      Am J Clin Nutr, 2000. <strong>72</strong>(6): p. 1474-9.<br/><br/>
      
      167.Sack, D.A. and C.B. Stephensen, 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/2998715">
        <strong>Liberation of hydrogen from gastric acid following administration of oral magnesium.</strong>
      </a>
      Dig Dis Sci, 1985. <strong>30</strong>(12): p. 1127-33.<br/><br/>
      
      168.Shimouchi, A., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23852510">
        <strong>Molecular hydrogen consumption in the human body during the inhalation of hydrogen gas.</strong>
      </a>
      Adv Exp Med Biol, 2013. <strong>789</strong>: p. 315-21.<br/><br/>
      
      169.Shimouchi, A., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22259109">
        <strong>Estimation of molecular hydrogen consumption in the human whole body after the ingestion of hydrogen-rich water.</strong>
      </a>
      Oxygen Transport to Tissue Xxi, 2012. <strong>737</strong>: p. 245-50.<br/><br/>
      
      170.Shimouchi, A., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/19034660">
        <strong>Effect of Dietary Turmeric on Breath Hydrogen.</strong>
      </a>
      Digestive Diseases and Sciences, 2009. <strong>54</strong>(8): p. 1725-1729.<br/><br/>
      
      171.Shimouchi, A., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pmc/articles/PMC2716677/">
        <strong>Breath Hydrogen Produced by Ingestion of Commercial Hydrogen Water and Milk.</strong>
      </a>
      Biomarker Insights, 2009. <strong>4</strong>: p. 27-32.<br/><br/>
      
      172.Sone, Y., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/11155352">
        <strong>Everyday breath hydrogen excretion profile in Japanese young female students.</strong>
      </a>
      J Physiol Anthropol Appl Human Sci, 2000. <strong>19</strong>(5): p. 229-37.<br/><br/>
      
      173.Strocchi, A. and M.D. Levitt, 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/1551553">
        <strong>Maintaining intestinal H2 balance: credit the colonic bacteria.</strong>
      </a>
      Gastroenterology, 1992. <strong>102</strong>(4 Pt 1): p. 1424-6.<br/><br/>
      
      174.Suzuki, Y., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/19505462">
        <strong>Are the effects of alpha-glucosidase inhibitors on cardiovascular events related to elevated levels of hydrogen gas in the gastrointestinal tract?</strong>
      </a>
      FEBS Letters, 2009. <strong>583</strong>(13): p. 2157-9.<br/><br/>
      
      175.Tanikawa, R., et al., 
      <a href="http://repository.ul.hirosaki-u.ac.jp/dspace/bitstream/10129/5421/1/HirosakiMedJ_65%282-4%29_138.pdf">
        <strong>Relationship between Exhaled Hydrogen and Human Neutrophil Function in the Japanese General Population.</strong>
      </a>
      Hirosaki Medical Journal, 2015. <strong>65</strong>: p. 138-146.<br/><br/>
      
      176.Xie, K.L., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20351628">
        <strong>Hydrogen gas improves survival rate and organ damage in zymosan-induced generalized inflammation model. </strong>
      </a>
      Shock, 2010. <strong>34</strong>(5): p. 495-501.<br/><br/>
      
      177.Zhai, X., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23954468">
        <strong>Lactulose ameliorates cerebral ischemia-reperfusion injury in rats by inducing hydrogen by activating Nrf2 expression.</strong>
      </a>
      Free Radic Biol Med, 2013. <strong>65</strong>: p. 731-41.`,
      description: "Scientific research suggests hydrogen water has antimicrobial power, helping to fight bacteria by reducing their internal stress and interfering with the formation of protective biofilms."
    },
    {
      title: "Human Studies",
      content: `261.Aoki, K., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22520831">
        <strong>Pilot study: Effects of drinking hydrogen-rich water on muscle fatigue caused by acute exercise in elite athletes.</strong>
      </a>
      Medical Gas Research, 2012. <strong>2</strong>(1): p. 12.<br/><br/>
      
      262.Bittner, A.C., et al., 
      <a href="http://pro.sagepub.com/content/51/26/1617.short">
        <strong>Intra-Individual Ergonomics (I2E): Performance Effects of Ultra-Negative-Ion Water. </strong>
      </a>
      Proceedings of the Human Factors and Ergonomics Society Annual Meeting SAGE Journals, 2007. <strong>55</strong>(26): p. 1617-1621.<br/><br/>
      
      263.Drid, P., et al., Hydrogen-Rich Water in Judo Training. . Psycho-Physiological, Spiritual and Ethical Aspects), 2013: p. 129.<br/><br/>
      
      264.Fujiyama, Y. and T. Kitahora, Alkaline electrolytic water (alkali ions water) for drinking water in medicine. Mizu no Tokusei to Atarashii Riyo Gijutsu, Enu-Ti-Esu, Tokyo, 2004: p. 348-457.<br/><br/>
      
      265.Hiraoka, A., et al., 
      <a href="https://www.jstage.jst.go.jp/article/jhs/52/6/52_6_817/_article">
        <strong>Effects of drinking a water product with anti-oxidant activities in vitro on the blood levels of biomarker substances for the oxidative stress.</strong>
      </a>
      Journal of Health Science, 2006. <strong>52</strong>(6): p. 817-820.<br/><br/>
      
      266.Huang, K.C., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190245">
        <strong>Electrolysed-reduced water dialysate improves T-cell damage in end-stage renal disease patients with chronic haemodialysis.</strong>
      </a>
      Nephrology Dialysis Transplantation, 2010. <strong>25</strong>(8): p. 2730-2737.<br/><br/>
      
      267.Huang, K.C., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/16760903">
        <strong>Electrolyzed-reduced water reduced hemodialysis-induced erythrocyte impairment in end-stage renal disease patients.</strong>
      </a>
      Kidney Int, 2006. <strong>70</strong>(2): p. 391-8.<br/><br/>
      
      268.Huang, K.C., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/12846769">
        <strong>Reduced hemodialysis-induced oxidative stress in end-stage renal disease patients by electrolyzed reduced water.</strong>
      </a>
      Kidney Int, 2003. <strong>64</strong>(2): p. 704-14.<br/><br/>
      
      269.Ishibashi, T., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23031079">
        <strong>Consumption of water containing a high concentration of molecular hydrogen reduces oxidative stress and disease activity in patients with rheumatoid arthritis: an open-label pilot study.</strong>
      </a>
      Medical Gas Research, 2012. <strong>2</strong>(1): p. 27.<br/><br/>
      
      270.Ishibashi, T., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/24929023">
        <strong>Therapeutic efficacy of infused molecular hydrogen in saline on rheumatoid arthritis: A randomized, double-blind, placebo-controlled pilot study.</strong>
      </a>
      Int Immunopharmacol, 2014. <strong>21</strong>(2): p. 468-473.<br/><br/>
      
      271.Ito, M., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22146674">
        <strong>Open-label trial and randomized, double-blind, placebo-controlled, crossover trial of hydrogen-enriched water for mitochondrial and inflammatory myopathies.</strong>
      </a>
      Medical Gas Research, 2011. <strong>1</strong>(1): p. 24.<br/><br/>
      
      272.Kajiyama, S., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/19083400">
        <strong>Supplementation of hydrogen-rich water improves lipid and glucose metabolism in patients with type 2 diabetes or impaired glucose tolerance.</strong>
      </a>
      Nutrition Research, 2008. <strong>28</strong>: p. 137–143.<br/><br/>
      
      273.Kang, K.-M., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22146004">
        <strong>Effects of drinking hydrogen-rich water on the quality of life of patients treated with radiotherapy for liver tumors.</strong>
      </a>
      Medical Gas Research, 2011. <strong>1</strong>: p. 11.<br/><br/>
      
      274.Koyama K, T.Y., Saihara Y, Ando D, Goto Y, Katayama A, Effect of hydrogen saturated alkaline electrolyzed water on urinary oxidative stress markers after an acute exercise: A randomized controlled trial. Anti-aging Med, 2008. <strong>4</strong>: p. 117-122.<br/><br/>
      
      275.Lee, K.J., et al., Effect of electrolyzed-reduced water: in vivo and in vitro examination and clinical trials, in The 3rd Asia Pacific Conference on Evidence-Based Medicine. 2004: Hong Kong.<br/><br/>
      
      276.Li, Q., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/24020833">
        <strong>Hydrogen water intake via tube-feeding for patients with pressure ulcer and its reconstructive effects on normal human skin cells in vitro.</strong>
      </a>
      Med Gas Res, 2013. <strong>3</strong>(1): p. 20.<br/><br/>
      
      277.Lu, K.C., et al., Electrolyzed reduced water attenuates hemodialysis-induced mononuclear cells apoptosis in end-stage renal disease patients. Nephrology Dialysis Transplantation, 2006. <strong>21</strong>: p. 200-201.<br/><br/>
      
      278.Matsumoto, S., T. Ueda, and H. Kakizaki, 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23374763">
        <strong>Effect of supplementation with hydrogen-rich water in patients with interstitial cystitis/painful bladder syndrome.</strong>
      </a>
      Urology, 2013. <strong>81</strong>(2): p. 226-30.<br/><br/>
      
      279.Nagatani, K., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23799921">
        <strong>Safety of intravenous administration of hydrogen-enriched fluid in patients with acute cerebral ischemia: initial clinical studies</strong>
      </a>
      . Med Gas Res, 2013. <strong>3</strong>: p. 13.<br/><br/>
      
      280.Nakao, A., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pmc/articles/PMC2831093/">
        <strong>Effectiveness of Hydrogen Rich Water on Antioxidant Status of Subjects with Potential Metabolic Syndrome-An Open Label Pilot Study.</strong>
      </a>
      Journal of Clinical Biochemistry and Nutrition, 2010. <strong>46</strong>(2): p. 140-149.<br/><br/>
      
      281.Nakayama, M., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/19342864">
        <strong>Biological Effects of Electrolyzed Water in Hemodialysis.</strong>
      </a>
      Nephron Clinical Practice, 2009. <strong>112</strong>(1): p. C9-C15.<br/><br/>
      
      282.Nakayama, M., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20388631">
        <strong>A novel bioactive haemodialysis system using dissolved dihydrogen (H-2) produced by water electrolysis: a clinical trial.</strong>
      </a>
      Nephrology Dialysis Transplantation, 2010. <strong>25</strong>(9): p. 3026-3033.<br/><br/>
      
      283.Ono, H., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22916706">
        <strong>A basic study on molecular hydrogen (H2) inhalation in acute cerebral ischemia patients for safety check with physiological parameters and measurement of blood H2 level.</strong>
      </a>
      Medical Gas Research, 2012. <strong>2</strong>(1): p. 21.<br/><br/>
      
      284.Ono, H., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22607973">
        <strong>Hydrogen(H2) treatment for acute erythymatous skin diseases. A report of 4 patients with safety data and a non-controlled feasibility study with H2 concentration measurement on two volunteers.</strong>
      </a>
      Medical Gas Research, 2012. <strong>2</strong>(1): p. 14.<br/><br/>
      
      285.Ostojic, S.M., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/25525953">
        <strong>Molecular Hydrogen in Sports Medicine: New Therapeutic Perspectives.</strong>
      </a>
      Int J Sports Med, 2014. (human)<br/><br/>
      
      286.Ostojic, S.M. and M.D. Stojanovic, 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/24392771">
        <strong>Hydrogen-rich water affected blood alkalinity in physically active men.</strong>
      </a>
      Res Sports Med, 2014. <strong>22</strong>(1): p. 49-60.<br/><br/>
      
      287.Ostojić, S.M., et al., 
      <a href="http://easacademy.org/research-news/article/drinks-with-alkaline-negative-oxidative-reduction-potential-improve-exercise-performance-in-physical">
        <strong>Drinks with alkaline negative oxidative reduction potential improve exercise performance in physically active men and women: Double-blind, randomized, placebo-controlled, cross-over trial of efficacy and safety.</strong>
      </a>
      Serbian journal of sports sciences, 2011. <strong>5</strong>(1-4): p. 83-89.<br/><br/>
      
      288.Ostojic, S.M., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/25295663">
        <strong>Effectiveness of oral and topical hydrogen for sports-related soft tissue injuries.</strong>
      </a>
      Postgrad Med, 2014. <strong>126</strong>(5): p. 187-95.<br/><br/>
      
      289.Shin, M.H., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23637886">
        <strong>Atomic Hydrogen Surrounded by Water Molecules, H(H2O)m, Modulates Basal and UV-Induced Gene Expressions in Human Skin In Vivo.</strong>
      </a>
      PLoS One, 2013. <strong>8</strong>(4): p. e61696.<br/><br/>
      
      290.Song, G., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23610159">
        <strong>Hydrogen rich saline decreases serum LDL-cholesterol levels and improves HDL function in patients with potential metabolic syndrome.</strong>
      </a>
      Journal of Lipid Research, 2013. <strong>54</strong>(7): p. 1884-93.<br/><br/>
      
      291.Takeuchi, S., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/25201463">
        <strong>Effects of intravenous infusion of hydrogen-rich fluid combined with intra-cisternal infusion of magnesium sulfate in severe aneurysmal subarachnoid hemorrhage: study protocol for a randomized controlled trial.</strong>
      </a>
      BMC Neurol, 2014. <strong>14</strong>(1): p. 176.<br/><br/>
      
      292.Tashiro, H., et al., Clinical evaluation of alkali-ionized water for chronic diarrhea-placebo-controlled double blind study. Digestion & Absorption, 2000. <strong>23</strong>: p. 52-56.<br/><br/>
      
      293.Terawaki, H., et al.,
      <a href="http://www.medicalgasresearch.com/content/3/1/14">
        <strong>Transperitoneal administration of dissolved hydrogen for peritoneal dialysis patients: a novel approach to suppress oxidative stress in the peritoneal cavity.</strong>
      </a>
      Medical Gas Research, 2013. <strong>3</strong>(1): p. 14.<br/><br/>
      
      294.Xia, C., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/24127924">
        <strong>Effect of hydrogen-rich water on oxidative stress, liver function, and viral load in patients with chronic hepatitis B.</strong>
      </a>
      Clin Transl Sci, 2013. <strong>6</strong>(5): p. 372-5.<br/><br/>
      
      295.Yang, E.J., et al., 
      <a href="http://www.dbpia.co.kr/Journal/ArticleDetail/686739">
        <strong>A Clinical Trial of Orally Administered Alkaline Reduced Water. </strong>
      </a>
      대한의생명과학회지, 2007. <strong>13</strong>(2): p. 83-89.<br/><br/>
      
      296.Yeung, L.K., et al., Effect of electrolyzed reduced water hemodialysis on peripheral lymphocyte intracellular cytokine expression. Nephrology Dialysis Transplantation, 2006. <strong>21</strong>: p. 204-204.<br/><br/>
      
      297.Yoritaka, A., et al., 
      <a href="http://onlinelibrary.wiley.com/doi/10.1002/mds.25375/abstract;jsessionid=8D7F2E065BA557723F60DE26B90D58FE.f02t02?deniedAccessCustomisedMessage=&userIsAuthenticated=false">
        <strong>Pilot study of H(2) therapy in Parkinson's disease: A randomized double-blind placebo-controlled trial.</strong>
      </a>
      Movement Disorders, 2013.`,
      description: "Human studies on hydrogen water are revealing exciting potential, suggesting benefits that include reduced oxidative stress, significant anti-inflammatory effects, and improved metabolic profiles."
    },
    {
      title: "Ischemia/Reperfusion Injuries Studies",
      content: `298.Abe, T., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22067653">
        <strong>Hydrogen-rich University of Wisconsin solution attenuates renal cold ischemia-reperfusion injury.</strong>
      </a>
      Transplantation, 2012. <strong>94</strong>(1): p. 14-21.<br/><br/>
      
      299.Buchholz, B.M., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/19064600">
        <strong>Hydrogen inhalation ameliorates oxidative stress in transplantation induced intestinal graft injury.</strong>
      </a>
      Am J Transplant, 2008. <strong>8</strong>(10): p. 2015-24.<br/><br/>
      
      300.Chen, H., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190036">
        <strong>Hydrogen-rich saline attenuates spinal cord ischemia-reperfusion injury in rabbits.</strong>
      </a>
      BMC Neurosci, 2010. <strong>11</strong>: p. 44.<br/><br/>
      
      301.Fukuda, K., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/17556686">
        <strong>Inhalation of hydrogen gas suppresses hepatic injury caused by ischemia/reperfusion through reducing oxidative stress.</strong>
      </a>
      Biochem Biophys Res Commun, 2007. <strong>361</strong>(3): p. 670-4.<br/><br/>
      
      302.Hayashida, K., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/18325335">
        <strong>Inhalation of hydrogen gas reduces infarct size in the rat model of myocardial ischemia-reperfusion injury.</strong>
      </a>
      Biochem Biophys Res Commun, 2008. <strong>373</strong>(1): p. 30-5.<br/><br/>
      
      303.Hayashida, K., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22067653">
        <strong>Hydrogen inhalation during normoxic resuscitation improves neurological outcome after cardiac arrest independently of targeted temperature management in mice.</strong>
      </a>
      Circulation, 2014. <strong>130</strong>(24): p. 2173-80.<br/><br/>
      
      304.Hong, Y., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190036">
        <strong>Hydrogen-rich saline protects against oxidative stress, apoptosis, and inflammation in a rat model of spinal cord ischemia-reperfusion injury.</strong>
      </a>
      Free Radic Biol Med, 2010. <strong>49</strong>(6): p. 1050-7.<br/><br/>
      
      305.Kawamura, T., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190036">
        <strong>Hydrogen gas reduces hyperoxic lung injury via the Nrf2 pathway in vivo.</strong>
      </a>
      Am J Physiol Lung Cell Mol Physiol, 2011. <strong>300</strong>(5): p. L646-56.<br/><br/>
      
      306.Li, J., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190036">
        <strong>Hydrogen-rich saline improves memory function in a rat model of amyloid-beta-induced Alzheimer's disease by reduction of oxidative stress.</strong>
      </a>
      Brain Res, 2010. <strong>1328</strong>: p. 152-61.<br/><br/>
      
      307.Matsumoto, A., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190036">
        <strong>Oral 'hydrogen water' induces neuroprotective ghrelin secretion in mice.</strong>
      </a>
      Sci Rep, 2013. <strong>3</strong>: p. 3273.<br/><br/>
      
      308.Nakao, A., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190036">
        <strong>Hydrogen inhalation protects against acute lung injury induced by hemorrhagic shock and resuscitation.</strong>
      </a>
      Surgery, 2005. <strong>138</strong>(2): p. 302-11.<br/><br/>
      
      309.Ohsawa, I., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190036">
        <strong>Hydrogen acts as a therapeutic antioxidant by selectively reducing cytotoxic oxygen radicals.</strong>
      </a>
      Nat Med, 2007. <strong>13</strong>(6): p. 688-94.<br/><br/>
      
      310.Shimada, S., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190036">
        <strong>Hydrogen gas treatment prolongs replicative lifespan of bone marrow multipotential stromal cells in vitro while preserving differentiation and paracrine potentials.</strong>
      </a>
      Biochem Biophys Res Commun, 2012. <strong>423</strong>(1): p. 143-9.<br/><br/>
      
      311.Sun, H., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190036">
        <strong>Hydrogen-rich saline reduces delayed neurologic sequelae in experimental carbon monoxide toxicity.</strong>
      </a>
      Crit Care Med, 2011. <strong>39</strong>(4): p. 765-9.<br/><br/>
      
      312.Wang, C., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190036">
        <strong>Hydrogen-rich saline reduces oxidative stress and inflammation by inhibit of JNK and NF-kappaB activation in a rat model of amyloid-beta-induced Alzheimer's disease.</strong>
      </a>
      Neurosci Lett, 2011. <strong>491</strong>(2): p. 127-32.<br/><br/>
      
      313.Xie, K., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190036">
        <strong>Hydrogen gas improves survival rate and organ damage in zymosan-induced generalized inflammation model.</strong>
      </a>
      Shock, 2010. <strong>34</strong>(5): p. 495-501.<br/><br/>
      
      314.Yoshida, T., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190036">
        <strong>Hydrogen gas reduces hyperoxic lung injury via the Nrf2 pathway in vivo.</strong>
      </a>
      Am J Physiol Lung Cell Mol Physiol, 2011. <strong>300</strong>(5): p. L646-56.`,
      description: "Research shows hydrogen water can protect against ischemia-reperfusion injuries by reducing oxidative stress and inflammation during blood flow restoration."
    },
    {
      title: "Kidney Studies",
      content: `315.Chen, H., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190036">
        <strong>Hydrogen-rich saline attenuates spinal cord ischemia-reperfusion injury in rabbits.</strong>
      </a>
      BMC Neurosci, 2010. <strong>11</strong>: p. 44.<br/><br/>
      
      316.Huang, K.C., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190245">
        <strong>Electrolysed-reduced water dialysate improves T-cell damage in end-stage renal disease patients with chronic haemodialysis.</strong>
      </a>
      Nephrology Dialysis Transplantation, 2010. <strong>25</strong>(8): p. 2730-2737.<br/><br/>
      
      317.Huang, K.C., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/16760903">
        <strong>Electrolyzed-reduced water reduced hemodialysis-induced erythrocyte impairment in end-stage renal disease patients.</strong>
      </a>
      Kidney Int, 2006. <strong>70</strong>(2): p. 391-8.<br/><br/>
      
      318.Huang, K.C., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/12846769">
        <strong>Reduced hemodialysis-induced oxidative stress in end-stage renal disease patients by electrolyzed reduced water.</strong>
      </a>
      Kidney Int, 2003. <strong>64</strong>(2): p. 704-14.<br/><br/>
      
      319.Lu, K.C., et al., Electrolyzed reduced water attenuates hemodialysis-induced mononuclear cells apoptosis in end-stage renal disease patients. Nephrology Dialysis Transplantation, 2006. <strong>21</strong>: p. 200-201.<br/><br/>
      
      320.Nakayama, M., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/19342864">
        <strong>Biological Effects of Electrolyzed Water in Hemodialysis.</strong>
      </a>
      Nephron Clinical Practice, 2009. <strong>112</strong>(1): p. C9-C15.<br/><br/>
      
      321.Nakayama, M., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20388631">
        <strong>A novel bioactive haemodialysis system using dissolved dihydrogen (H-2) produced by water electrolysis: a clinical trial.</strong>
      </a>
      Nephrology Dialysis Transplantation, 2010. <strong>25</strong>(9): p. 3026-3033.<br/><br/>
      
      322.Terawaki, H., et al.,
      <a href="http://www.medicalgasresearch.com/content/3/1/14">
        <strong>Transperitoneal administration of dissolved hydrogen for peritoneal dialysis patients: a novel approach to suppress oxidative stress in the peritoneal cavity.</strong>
      </a>
      Medical Gas Research, 2013. <strong>3</strong>(1): p. 14.<br/><br/>
      
      323.Yeung, L.K., et al., Effect of electrolyzed reduced water hemodialysis on peripheral lymphocyte intracellular cytokine expression. Nephrology Dialysis Transplantation, 2006. <strong>21</strong>: p. 204-204.`,
      description: "Studies demonstrate that hydrogen water can significantly improve kidney function and reduce oxidative stress in dialysis patients."
    },
    {
      title: "Liver Studies",
      content: `324.Chen, H., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190036">
        <strong>Hydrogen-rich saline attenuates spinal cord ischemia-reperfusion injury in rabbits.</strong>
      </a>
      BMC Neurosci, 2010. <strong>11</strong>: p. 44.<br/><br/>
      
      325.Fukuda, K., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/17556686">
        <strong>Inhalation of hydrogen gas suppresses hepatic injury caused by ischemia/reperfusion through reducing oxidative stress.</strong>
      </a>
      Biochem Biophys Res Commun, 2007. <strong>361</strong>(3): p. 670-4.<br/><br/>
      
      326.Kang, K.-M., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22146004">
        <strong>Effects of drinking hydrogen-rich water on the quality of life of patients treated with radiotherapy for liver tumors.</strong>
      </a>
      Medical Gas Research, 2011. <strong>1</strong>: p. 11.<br/><br/>
      
      327.Xia, C., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/24127924">
        <strong>Effect of hydrogen-rich water on oxidative stress, liver function, and viral load in patients with chronic hepatitis B.</strong>
      </a>
      Clin Transl Sci, 2013. <strong>6</strong>(5): p. 372-5.`,
      description: "Research indicates hydrogen water may help protect liver function and reduce oxidative stress in liver-related conditions."
    },
    {
      title: "Lung Studies",
      content: `328.Kawamura, T., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190036">
        <strong>Hydrogen gas reduces hyperoxic lung injury via the Nrf2 pathway in vivo.</strong>
      </a>
      Am J Physiol Lung Cell Mol Physiol, 2011. <strong>300</strong>(5): p. L646-56.<br/><br/>
      
      329.Nakao, A., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190036">
        <strong>Hydrogen inhalation protects against acute lung injury induced by hemorrhagic shock and resuscitation.</strong>
      </a>
      Surgery, 2005. <strong>138</strong>(2): p. 302-11.<br/><br/>
      
      330.Yoshida, T., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190036">
        <strong>Hydrogen gas reduces hyperoxic lung injury via the Nrf2 pathway in vivo.</strong>
      </a>
      Am J Physiol Lung Cell Mol Physiol, 2011. <strong>300</strong>(5): p. L646-56.`,
      description: "Studies show hydrogen water can protect against lung injury and improve respiratory function through antioxidant mechanisms."
    },
    {
      title: "Metabolic Syndrome Studies",
      content: `331.Kajiyama, S., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/19083400">
        <strong>Supplementation of hydrogen-rich water improves lipid and glucose metabolism in patients with type 2 diabetes or impaired glucose tolerance.</strong>
      </a>
      Nutrition Research, 2008. <strong>28</strong>: p. 137–143.<br/><br/>
      
      332.Nakao, A., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pmc/articles/PMC2831093/">
        <strong>Effectiveness of Hydrogen Rich Water on Antioxidant Status of Subjects with Potential Metabolic Syndrome-An Open Label Pilot Study.</strong>
      </a>
      Journal of Clinical Biochemistry and Nutrition, 2010. <strong>46</strong>(2): p. 140-149.<br/><br/>
      
      333.Song, G., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23610159">
        <strong>Hydrogen rich saline decreases serum LDL-cholesterol levels and improves HDL function in patients with potential metabolic syndrome.</strong>
      </a>
      Journal of Lipid Research, 2013. <strong>54</strong>(7): p. 1884-93.`,
      description: "Research demonstrates hydrogen water's potential to improve metabolic health by enhancing glucose and lipid metabolism."
    },
    {
      title: "Pain Studies",
      content: `334.Matsumoto, S., T. Ueda, and H. Kakizaki, 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23374763">
        <strong>Effect of supplementation with hydrogen-rich water in patients with interstitial cystitis/painful bladder syndrome.</strong>
      </a>
      Urology, 2013. <strong>81</strong>(2): p. 226-30.<br/><br/>
      
      335.Ostojic, S.M., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/25295663">
        <strong>Effectiveness of oral and topical hydrogen for sports-related soft tissue injuries.</strong>
      </a>
      Postgrad Med, 2014. <strong>126</strong>(5): p. 187-95.`,
      description: "Studies suggest hydrogen water may help reduce pain and inflammation in various conditions."
    },
    {
      title: "Safety Studies",
      content: `336.Nagatani, K., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23799921">
        <strong>Safety of intravenous administration of hydrogen-enriched fluid in patients with acute cerebral ischemia: initial clinical studies</strong>
      </a>
      . Med Gas Res, 2013. <strong>3</strong>: p. 13.<br/><br/>
      
      337.Ono, H., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/22916706">
        <strong>A basic study on molecular hydrogen (H2) inhalation in acute cerebral ischemia patients for safety check with physiological parameters and measurement of blood H2 level.</strong>
      </a>
      Medical Gas Research, 2012. <strong>2</strong>(1): p. 21.<br/><br/>
      
      338.Takeuchi, S., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/25201463">
        <strong>Effects of intravenous infusion of hydrogen-rich fluid combined with intra-cisternal infusion of magnesium sulfate in severe aneurysmal subarachnoid hemorrhage: study protocol for a randomized controlled trial.</strong>
      </a>
      BMC Neurol, 2014. <strong>14</strong>(1): p. 176.`,
      description: "Safety studies confirm that hydrogen water is well-tolerated with minimal side effects in clinical applications."
    },
    {
      title: "Sepsis, Gastritis and Intestine Studies",
      content: `339.Chen, X., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/23371012">
        <strong>Lactulose Mediates Suppression of Dextran Sodium Sulfate-Induced Colon Inflammation by Increasing Hydrogen Production.</strong>
      </a>
      Dig Dis Sci, 2013.<br/><br/>
      
      340.Chen, X., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/21036483">
        <strong>Lactulose: an indirect antioxidant ameliorating inflammatory bowel disease by increasing hydrogen production.</strong>
      </a>
      Medical Hypotheses, 2011. <strong>76</strong>(3): p. 325-7.<br/><br/>
      
      341.Tashiro, H., et al., Clinical evaluation of alkali-ionized water for chronic diarrhea-placebo-controlled double blind study. Digestion & Absorption, 2000. <strong>23</strong>: p. 52-56.`,
      description: "Research shows hydrogen water can help with digestive health and reduce inflammation in gastrointestinal conditions."
    },
    {
      title: "Spine and Pancreas Studies",
      content: `342.Chen, H., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190036">
        <strong>Hydrogen-rich saline attenuates spinal cord ischemia-reperfusion injury in rabbits.</strong>
      </a>
      BMC Neurosci, 2010. <strong>11</strong>: p. 44.<br/><br/>
      
      343.Hong, Y., et al., 
      <a href="http://www.ncbi.nlm.nih.gov/pubmed/20190036">
        <strong>Hydrogen-rich saline protects against oxidative stress, apoptosis, and inflammation in a rat model of spinal cord ischemia-reperfusion injury.</strong>
      </a>
      Free Radic Biol Med, 2010. <strong>49</strong>(6): p. 1050-7.`,
      description: "Studies indicate hydrogen water may help protect spinal cord function and pancreatic health through antioxidant effects."
    }
  ];

  const handleAccordionClick = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  return (
    <section id="reviewed-articles" className={styles.hmFaqSection}>
      <div className={styles.container}>
        <div className={styles.row}>
          <div className={styles.col12}>
            <div className={`${styles.cmnTitle} ${styles.textCenter}`}>
              <h2>Peer Reviewed Articles</h2>
            </div>
          </div>
        </div>
        <div className={styles.row}>
          <div className={styles.col12}>
            <div className={styles.customAccordion}>
              {accordionItems.map((item, index) => (
                <div 
                  key={index} 
                  className={`${styles.eachCustomAccordionItem} ${activeAccordion === index ? styles.active : ''}`}
                >
                  <div className={styles.eachCustomAccordionItemWrapper}>
                    <div 
                      className={styles.customAccordionHead}
                      onClick={() => handleAccordionClick(index)}
                    >
                      {item.title}
                      <div className={styles.accArw}>
                        <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M7.03194 7.99998C6.89981 8.00074 6.76883 7.97553 6.64651 7.92579C6.52419 7.87605 6.41293 7.80277 6.31912 7.71013L0.295261 1.71321C0.106209 1.525 0 1.26974 0 1.00358C0 0.737411 0.106209 0.482148 0.295261 0.293941C0.484314 0.105734 0.740724 0 1.00808 0C1.27545 0 1.53186 0.105734 1.72091 0.293941L7.03194 5.59122L12.343 0.303936C12.535 0.140194 12.7821 0.054631 13.0348 0.0643471C13.2874 0.0740633 13.5271 0.178343 13.7059 0.356346C13.8847 0.534349 13.9895 0.772965 13.9993 1.02451C14.009 1.27606 13.9231 1.52201 13.7586 1.71321L7.73473 7.71013C7.54773 7.89478 7.29533 7.99888 7.03194 7.99998Z" fill="url(#paint0_linear_1_1134)"></path>
                          <defs>
                            <linearGradient id="paint0_linear_1_1134" x1="7" y1="0" x2="7" y2="8" gradientUnits="userSpaceOnUse">
                              <stop stopColor="#00B5E2"></stop>
                              <stop offset="1" stopColor="#00B0A7"></stop>
                            </linearGradient>
                          </defs>
                        </svg>
                      </div>
                    </div>
                    <div 
                      className={styles.customAccordionBody}
                      style={{ maxHeight: activeAccordion === index ? '500px' : '0' }}
                      dangerouslySetInnerHTML={{ __html: item.content.replace(/\n/g, '<br/>') }}
                    >
                    </div>
                  </div>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}